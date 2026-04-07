<template>
  <div class="creator-layout">
    <aside class="creator-sidebar">
      <div class="brand-block">
        <span class="brand-mark">J</span>
        <div>
          <strong>掘金创作后台</strong>
          <p>{{ authStore.roleLabel }} · {{ authStore.user?.title }}</p>
        </div>
      </div>

      <button type="button" class="nav-item active">
        <el-icon><DataBoard /></el-icon>
        <span>工作台</span>
      </button>

      <div class="permission-block">
        <div class="permission-title">当前权限</div>
        <span class="permission-tag" v-for="permission in authStore.user?.permissions ?? []" :key="permission">
          {{ permission }}
        </span>
      </div>
    </aside>

    <main class="creator-main">
      <header class="creator-topbar">
        <div>
          <h1>创作者中心</h1>
          <p>基于 RBAC 的角色权限控制示例</p>
        </div>
        <div class="topbar-actions">
          <el-button text @click="$router.push('/')">返回前台</el-button>
          <el-dropdown>
            <div class="user-entry">
              <el-avatar :src="authStore.user?.avatar" :size="36" />
              <div>
                <strong>{{ authStore.user?.name }}</strong>
                <span>{{ authStore.roleLabel }}</span>
              </div>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="$router.push('/')">前往首页</el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <section class="creator-content">
        <router-view></router-view>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout();
  ElMessage.success("已退出登录");
  router.push("/");
};
</script>

<style scoped>
.creator-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  min-height: 100vh;
  background: #f4f6f8;
}

.creator-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 28px 20px;
  border-right: 1px solid #e5e6eb;
  background:
    radial-gradient(circle at top left, rgba(30, 128, 255, 0.08), transparent 22%),
    #fff;
}

.brand-block {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1e80ff, #4fa2ff);
  color: #fff;
  font-size: 24px;
  font-weight: 700;
}

.brand-block strong {
  display: block;
  color: #1d2129;
}

.brand-block p {
  margin: 4px 0 0;
  color: #86909c;
  font-size: 13px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 14px 16px;
  border: none;
  border-radius: 16px;
  background: #edf5ff;
  color: #1e80ff;
  font-weight: 600;
}

.permission-block {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: auto;
  padding: 18px;
  border-radius: 20px;
  background: #f7f8fa;
}

.permission-title {
  width: 100%;
  color: #1d2129;
  font-size: 14px;
  font-weight: 600;
}

.permission-tag {
  padding: 6px 10px;
  border-radius: 999px;
  background: #fff;
  color: #4e5969;
  font-size: 12px;
}

.creator-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.creator-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 24px 28px 16px;
}

.creator-topbar h1 {
  margin: 0;
  color: #1d2129;
  font-size: 28px;
}

.creator-topbar p {
  margin: 8px 0 0;
  color: #86909c;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-entry {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 12px 30px rgba(17, 24, 39, 0.05);
  cursor: pointer;
}

.user-entry strong,
.user-entry span {
  display: block;
}

.user-entry strong {
  color: #1d2129;
  font-size: 14px;
}

.user-entry span {
  margin-top: 2px;
  color: #86909c;
  font-size: 12px;
}

.creator-content {
  padding: 0 28px 28px;
}

@media (max-width: 992px) {
  .creator-layout {
    grid-template-columns: 1fr;
  }

  .creator-sidebar {
    border-right: none;
    border-bottom: 1px solid #e5e6eb;
  }

  .creator-topbar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
