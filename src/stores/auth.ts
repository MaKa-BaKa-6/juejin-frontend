import { computed, ref } from "vue";
import { defineStore } from "pinia";
import defaultAvatar from "@/assets/user.png";

export type UserRole = "reader" | "creator" | "admin";
export type PermissionKey =
  | "article.read"
  | "comment.create"
  | "dashboard.view"
  | "article.write"
  | "article.publish"
  | "analytics.view"
  | "user.manage";

export interface AuthUser {
  id: string;
  name: string;
  title: string;
  avatar: string;
  role: UserRole;
  permissions: PermissionKey[];
}

interface LoginPayload {
  account: string;
  password: string;
  role: UserRole;
}

interface PersistedAuthState {
  accessToken: string;
  user: AuthUser | null;
}

const AUTH_STORAGE_KEY = "juejin_auth_state";

const roleProfiles: Record<
  UserRole,
  {
    label: string;
    title: string;
    landingPage: string;
    permissions: PermissionKey[];
  }
> = {
  reader: {
    label: "普通用户",
    title: "内容探索者",
    landingPage: "/",
    permissions: ["article.read", "comment.create"],
  },
  creator: {
    label: "创作者",
    title: "创作合伙人",
    landingPage: "/creator",
    permissions: ["article.read", "comment.create", "dashboard.view", "article.write", "article.publish", "analytics.view"],
  },
  admin: {
    label: "管理员",
    title: "平台管理员",
    landingPage: "/creator",
    permissions: ["article.read", "comment.create", "dashboard.view", "article.write", "article.publish", "analytics.view", "user.manage"],
  },
};

const normalizeName = (account: string) => {
  const value = account.trim();
  if (!value) return "掘友";
  const name = value.includes("@") ? value.split("@")[0] || value : value;
  return name.slice(0, 12);
};

const buildUser = (role: UserRole, account: string): AuthUser => {
  const profile = roleProfiles[role];
  return {
    id: `${role}-${Date.now()}`,
    name: normalizeName(account),
    title: profile.title,
    avatar: defaultAvatar,
    role,
    permissions: profile.permissions,
  };
};

export const useAuthStore = defineStore("auth", () => {
  const accessToken = ref("");
  const user = ref<AuthUser | null>(null);
  const hydrated = ref(false);

  const isAuthenticated = computed(() => Boolean(accessToken.value && user.value));
  const roleLabel = computed(() => (user.value ? roleProfiles[user.value.role].label : "游客"));
  const landingPage = computed(() => (user.value ? roleProfiles[user.value.role].landingPage : "/"));

  const syncLegacyToken = () => {
    if (typeof window === "undefined") return;
    if (accessToken.value) localStorage.setItem("access_token", accessToken.value);
    else localStorage.removeItem("access_token");
  };

  const persist = () => {
    if (typeof window === "undefined") return;
    const payload: PersistedAuthState = {
      accessToken: accessToken.value,
      user: user.value,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));
    syncLegacyToken();
  };

  const hydrate = () => {
    if (hydrated.value || typeof window === "undefined") return;
    hydrated.value = true;
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      syncLegacyToken();
      return;
    }
    try {
      const payload = JSON.parse(raw) as PersistedAuthState;
      accessToken.value = payload.accessToken || "";
      user.value = payload.user || null;
      syncLegacyToken();
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      accessToken.value = "";
      user.value = null;
      syncLegacyToken();
    }
  };

  const login = (payload: LoginPayload) => {
    accessToken.value = `mock-token-${payload.role}-${payload.password.length}-${Date.now()}`;
    user.value = buildUser(payload.role, payload.account);
    persist();
  };

  const logout = () => {
    accessToken.value = "";
    user.value = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    syncLegacyToken();
  };

  const hasRole = (roles: UserRole[]) => {
    if (!user.value) return false;
    return roles.includes(user.value.role);
  };

  const hasPermission = (permissions: PermissionKey | PermissionKey[]) => {
    if (!user.value) return false;
    const requiredList = Array.isArray(permissions) ? permissions : [permissions];
    return requiredList.every((permission) => user.value!.permissions.includes(permission));
  };

  hydrate();

  return {
    accessToken,
    user,
    hydrated,
    isAuthenticated,
    roleLabel,
    landingPage,
    hydrate,
    login,
    logout,
    hasRole,
    hasPermission,
    roleProfiles,
  };
});
