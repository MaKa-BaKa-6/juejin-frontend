<template>
  <header class="bg-white stick-top shadow-sm" style="height: 60px; z-index: 100">
    <div class="container h-100 d-flex justify-content-between align-items-center">
      <div class="d-flex align-items-center">
        <img src="@/assets/vue.svg" alt="" @click="$router.push('/')" height="22" class="me-4 cursor-pointer" />
        <nav class="d-md-flex align-items-center gap-4 d-none">
          <a href="#" class="text-primary text-decoration-none">首页</a>
        </nav>
      </div>
      <div class="d-flex align-items-center gap-3">
        <div class="d-md-block d-none" style="width: 250px">
          <el-input placeholder="探索每一篇文章" v-model="searchKey"></el-input>
        </div>
        <el-button type="primary" size="small" @click="$router.push('/creator')">创作者中心</el-button>
        <div class="text-primary cursor-pointer ms-2" style="font-size: 14px" @click="uiStore.openLoginModal()" v-if="!isLogged">登录/注册</div>
        <el-dropdown v-else>
          <div class="d-flex align-items-center gap-2 cursor-pointer ms-2">
            <el-avatar :src="authStore.user?.avatar || image2" :size="30">user</el-avatar>
            <span class="text-secondary d-none d-md-inline" style="font-size: 13px">{{ authStore.user?.name }}</span>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item v-if="authStore.hasPermission('dashboard.view')" @click="$router.push('/creator')">创作者中心</el-dropdown-item>
              <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </header>
</template>
<script setup lang="ts">
import { ElMessage } from "element-plus";
import image2 from "@/assets/image2.jpg";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useUiStore } from "@/stores/ui";

const searchKey = ref("");
const router = useRouter();
const authStore = useAuthStore();
const uiStore = useUiStore();
const isLogged = computed(() => authStore.isAuthenticated);

const handleLogout = () => {
  authStore.logout();
  ElMessage.success("已退出登录");
  router.push("/");
};
</script>

<style scoped></style>
