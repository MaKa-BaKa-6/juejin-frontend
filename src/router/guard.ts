import type { Router } from "vue-router";
import { ElMessage } from "element-plus";
import { useAuthStore } from "@/stores/auth";
import { useUiStore } from "@/stores/ui";
import type { PermissionKey, UserRole } from "@/stores/auth";

export const setupRouterGuard = (router: Router) => {
  router.beforeEach((to, from) => {
    const authStore = useAuthStore();
    const uiStore = useUiStore();
    authStore.hydrate();

    const requiresAuth = Boolean(to.meta.requiresAuth);
    const guestOnly = Boolean(to.meta.guestOnly);
    const allowedRoles = (to.meta.allowedRoles ?? []) as UserRole[];
    const requiredPermissions = (to.meta.requiredPermissions ?? []) as PermissionKey[];

    if (to.name === "Login" && !authStore.isAuthenticated) {
      uiStore.openLoginModal({
        redirect: typeof to.query.redirect === "string" ? to.query.redirect : "",
      });
      return from.fullPath && from.fullPath !== "/login" ? from.fullPath : "/";
    }

    if (guestOnly && authStore.isAuthenticated) {
      return typeof to.query.redirect === "string" ? to.query.redirect : authStore.landingPage;
    }

    if (!requiresAuth && allowedRoles.length === 0 && requiredPermissions.length === 0) {
      return true;
    }

    if (!authStore.isAuthenticated) {
      ElMessage.warning("登录后即可访问该页面");
      uiStore.openLoginModal({ redirect: to.fullPath });
      return from.fullPath && from.fullPath !== "/login" ? from.fullPath : "/";
    }

    if (allowedRoles.length > 0 && !authStore.hasRole(allowedRoles)) {
      ElMessage.warning("当前账号角色暂无访问权限");
      return authStore.landingPage;
    }

    if (requiredPermissions.length > 0 && !authStore.hasPermission(requiredPermissions)) {
      ElMessage.warning("当前账号缺少访问该页面的权限");
      return authStore.landingPage;
    }

    return true;
  });
};
