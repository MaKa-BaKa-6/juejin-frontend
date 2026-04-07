import { createRouter, createWebHashHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import FrontLayout from "../layout/FrontLayout.vue";
import MainLayout from "../layout/MainLayout.vue";
import ArticleList from "@/views/Front/ArticleList.vue";
import Detail from "@/views/Article/Detail.vue";
import { setupRouterGuard } from "./guard";
import type { PermissionKey, UserRole } from "@/stores/auth";

const routes: Array<RouteRecordRaw> = [
  // 前台公共区域
  {
    path: "/",
    component: FrontLayout,
    children: [
      {
        path: "",
        name: "Explore",
        component: ArticleList,
      },
      {
        path: "article/:id",
        name: "ArticleDetail",
        component: Detail,
      },
    ],
  },
  //   后台创作者中心
  {
    path: "/creator",
    component: MainLayout,
    redirect: { name: "CreatorDashboard" },
    children: [
      {
        path: "",
        name: "CreatorDashboard",
        component: () => import("@/views/Creator/Dashboard.vue"),
        meta: {
          requiresAuth: true,
          allowedRoles: ["creator", "admin"] as UserRole[],
          requiredPermissions: ["dashboard.view"] as PermissionKey[],
        },
      },
    ],
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login/index.vue"),
    meta: {
      guestOnly: true,
    },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

setupRouterGuard(router);

export default router;
