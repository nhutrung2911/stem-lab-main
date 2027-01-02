"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
  setOnAuthExpired,
} from "@/lib/axios";
import {
  getCurrentUser,
  loginAccount,
  loginWithGoogleToken,
  logoutAccount,
} from "@/services/authService";

const AuthContext = createContext(null);

const MOCK_AUTH_STORAGE_KEY = "stem-lab-mock-auth-session-v1";

export const MOCK_ACCOUNTS = [
  {
    id: "mock-admin-01",
    label: "Admin",
    fullname: "Quản trị viên STEM Lab",
    username: "admin",
    email: "admin@stemlab.edu.vn",
    password: "29112006",
    role: "admin",
    grade: "8",
    birthday: "2006-11-29",
    gender: "Nam",
    school: "Hệ thống STEM Lab",
    phone: "0901234567",
    bio: "Quản trị nội dung và phòng thí nghiệm ảo STEM Lab.",
    avatarColor: "bg-primary",
    isMock: true,
  },
  {
    id: "mock-student-01",
    label: "Học sinh",
    fullname: "Nguyễn Như Trung",
    username: "hocsinh",
    email: "hocsinh@stemlab.edu.vn",
    password: "29112006",
    role: "student",
    grade: "8",
    birthday: "2012-08-15",
    gender: "Nam",
    school: "THCS Lê Quý Đôn",
    phone: "0987654321",
    bio: "Yêu thích các thí nghiệm Vật lý, Hóa học và Toán trực quan.",
    avatarColor: "bg-primary",
    isMock: true,
  },
];

const PROFILE_OVERRIDES_KEY = "stem-lab-profile-overrides-v1";

function readProfileOverrides() {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROFILE_OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeProfileOverride(userKey, patch) {
  if (typeof window === "undefined" || !userKey) return;
  try {
    const all = readProfileOverrides();
    all[userKey] = { ...(all[userKey] || {}), ...patch };
    window.localStorage.setItem(PROFILE_OVERRIDES_KEY, JSON.stringify(all));
  } catch {
    // Bỏ qua nếu localStorage bị giới hạn
  }
}

function applyProfileOverride(user) {
  if (!user) return null;
  const key = user.username || user.id;
  const overrides = readProfileOverrides();
  if (key && overrides[key]) {
    return { ...user, ...overrides[key] };
  }
  return user;
}

function readMockSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(MOCK_AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (String(parsed?.role || "").toLowerCase() === "teacher") {
      window.localStorage.removeItem(MOCK_AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeMockSession(user) {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      window.localStorage.setItem(MOCK_AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(MOCK_AUTH_STORAGE_KEY);
    }
  } catch {
    // Bỏ qua nếu localStorage bị giới hạn
  }
}

// Deduplicate the initial session restore (prevents React StrictMode double-mount from rotating the refresh token twice)
let initialBootstrapPromise = null;

// Restores the user session once on app load using the stored accessToken (cached in initialBootstrapPromise)
function runInitialBootstrap() {
  if (!initialBootstrapPromise) {
    initialBootstrapPromise = (async () => {
      const mockUser = readMockSession();
      if (mockUser) {
        return mockUser;
      }

      const existingToken = getAccessToken();
      if (!existingToken) {
        return null;
      }

      try {
        // If the stored accessToken is expired, the Axios interceptor will refresh it and retry automatically
        const meResponse = await getCurrentUser();
        return meResponse?.data || null;
      } catch {
        clearAccessToken();
        return null;
      }
    })();
  }

  return initialBootstrapPromise;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setOnAuthExpired(() => {
      if (active) {
        setUser(null);
      }
    });

    runInitialBootstrap()
      .then((hydratedUser) => {
        if (active) {
          setUser(hydratedUser);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
      setOnAuthExpired(null);
    };
  }, []);

  const login = useCallback(async ({ username, password }) => {
    const normalized = String(username || "").trim().toLowerCase();
    const matchedMock = MOCK_ACCOUNTS.find(
      (acc) =>
        (normalized === acc.username || normalized === acc.email) &&
        password === acc.password,
    );

    if (matchedMock) {
      const baseUser = {
        id: matchedMock.id,
        fullname: matchedMock.fullname,
        username: matchedMock.username,
        email: matchedMock.email,
        role: matchedMock.role,
        grade: matchedMock.grade,
        teachingGrades: matchedMock.teachingGrades,
        teachingSubject: matchedMock.teachingSubject,
        academicTitle: matchedMock.academicTitle,
        yearsOfExperience: matchedMock.yearsOfExperience,
        birthday: matchedMock.birthday,
        gender: matchedMock.gender,
        school: matchedMock.school,
        phone: matchedMock.phone,
        bio: matchedMock.bio,
        avatarColor: matchedMock.avatarColor,
        isMock: true,
      };
      const mockUser = applyProfileOverride(baseUser);
      writeMockSession(mockUser);
      setUser(mockUser);
      initialBootstrapPromise = Promise.resolve(mockUser);

      return {
        message: `Đăng nhập tài khoản ${matchedMock.label} thành công!`,
        data: {
          accessToken: `mock-token-${matchedMock.role}`,
          user: mockUser,
        },
      };
    }

    const result = await loginAccount({ username, password });
    const nextToken = result?.data?.accessToken || null;
    const nextUser = result?.data?.user || null;

    writeMockSession(null);
    setAccessToken(nextToken);
    setUser(nextUser);
    initialBootstrapPromise = Promise.resolve(nextUser);

    return result;
  }, []);

  const loginWithGoogle = useCallback(async (idToken) => {
    const result = await loginWithGoogleToken(idToken);
    const nextToken = result?.data?.accessToken || null;
    const nextUser = result?.data?.user || null;

    setAccessToken(nextToken);
    setUser(nextUser);
    initialBootstrapPromise = Promise.resolve(nextUser);

    return result;
  }, []);

  const logout = useCallback(async () => {
    const isMockSession = Boolean(readMockSession());
    try {
      if (!isMockSession) {
        await logoutAccount();
      }
    } catch {
      // Always clear client session state even on network errors so the user can still sign out
    } finally {
      writeMockSession(null);
      clearAccessToken();
      setUser(null);
      initialBootstrapPromise = Promise.resolve(null);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const meResponse = await getCurrentUser();
    const nextUser = applyProfileOverride(meResponse?.data || null);
    setUser(nextUser);
    initialBootstrapPromise = Promise.resolve(nextUser);
    return nextUser;
  }, []);

  const updateProfile = useCallback(
    async (patch) => {
      if (!user) return null;
      const nextUser = { ...user, ...patch };
      const key = nextUser.username || nextUser.id;
      writeProfileOverride(key, patch);
      if (nextUser.isMock) {
        writeMockSession(nextUser);
      }
      setUser(nextUser);
      initialBootstrapPromise = Promise.resolve(nextUser);
      return nextUser;
    },
    [user],
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      loginWithGoogle,
      logout,
      refreshUser,
      updateProfile,
    }),
    [user, isLoading, login, loginWithGoogle, logout, refreshUser, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth phải được gọi bên trong AuthProvider.");
  }
  return context;
}
