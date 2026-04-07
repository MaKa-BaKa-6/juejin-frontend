<template>
  <div class="creator-dashboard">
    <div class="hero-card">
      <div>
        <span class="hero-badge">{{ authStore.roleLabel }}</span>
        <h1>{{ authStore.user?.name }}，欢迎进入创作者工作台</h1>
        <p>这里先放一个轻量的创作者后台首页，用来承接 RBAC 权限验证和后续后台模块扩展。</p>
      </div>
      <div class="hero-summary">
        <div>
          <strong>{{ authStore.user?.permissions.length ?? 0 }}</strong>
          <span>已授权权限</span>
        </div>
        <div>
          <strong>{{ authStore.user?.role === "admin" ? "ALL" : "LIMITED" }}</strong>
          <span>访问级别</span>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <section class="surface-card">
        <div class="section-header">
          <h2>角色能力</h2>
          <span>RBAC</span>
        </div>
        <div class="permission-list">
          <div class="permission-item" v-for="permission in authStore.user?.permissions ?? []" :key="permission">
            <span>{{ permission }}</span>
            <b>已启用</b>
          </div>
        </div>
      </section>

      <section class="surface-card">
        <div class="section-header">
          <h2>推荐动作</h2>
          <span>Action</span>
        </div>
        <div class="action-list">
          <div class="action-item" v-if="authStore.hasPermission('article.write')">
            <strong>开始创作</strong>
            <p>当前角色可以创建与编辑文章，适合接入草稿编辑器。</p>
          </div>
          <div class="action-item" v-if="authStore.hasPermission('analytics.view')">
            <strong>查看数据</strong>
            <p>后续可以把阅读量、互动率、粉丝增长接到这个区域。</p>
          </div>
          <div class="action-item" v-if="authStore.hasPermission('user.manage')">
            <strong>用户管理</strong>
            <p>管理员专属入口，后续可接举报、封禁、角色分配等模块。</p>
          </div>
          <div class="action-item" v-if="!authStore.hasPermission('user.manage')">
            <strong>权限边界已生效</strong>
            <p>当前账号无法进入管理员能力区，这正是 RBAC 的预期行为。</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
</script>

<style scoped>
.creator-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 28px 32px;
  border: 1px solid #e5e6eb;
  border-radius: 28px;
  background:
    radial-gradient(circle at top right, rgba(30, 128, 255, 0.14), transparent 22%),
    linear-gradient(180deg, #ffffff, #fafcff);
  box-shadow: 0 24px 60px rgba(17, 24, 39, 0.05);
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 999px;
  background: #e8f3ff;
  color: #1e80ff;
  font-size: 12px;
  font-weight: 600;
}

.hero-card h1 {
  margin: 18px 0 12px;
  color: #1d2129;
  font-size: 30px;
  line-height: 1.2;
}

.hero-card p {
  margin: 0;
  color: #4e5969;
  line-height: 1.8;
}

.hero-summary {
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  gap: 14px;
}

.hero-summary div {
  padding: 18px 16px;
  border-radius: 20px;
  background: #f7f8fa;
  text-align: center;
}

.hero-summary strong {
  display: block;
  color: #1d2129;
  font-size: 26px;
  font-weight: 700;
}

.hero-summary span {
  display: block;
  margin-top: 8px;
  color: #86909c;
  font-size: 13px;
}

.content-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 24px;
}

.surface-card {
  padding: 24px;
  border: 1px solid #e5e6eb;
  border-radius: 24px;
  background: #fff;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.section-header h2 {
  margin: 0;
  color: #1d2129;
  font-size: 20px;
}

.section-header span {
  color: #1e80ff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.permission-list,
.action-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.permission-item,
.action-item {
  padding: 16px 18px;
  border-radius: 18px;
  background: #f7f8fa;
}

.permission-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.permission-item span,
.action-item p {
  color: #4e5969;
}

.permission-item b {
  color: #16a34a;
  font-size: 12px;
}

.action-item strong {
  display: block;
  color: #1d2129;
  font-size: 16px;
}

.action-item p {
  margin: 8px 0 0;
  line-height: 1.7;
  font-size: 14px;
}

@media (max-width: 992px) {
  .hero-card,
  .content-grid {
    grid-template-columns: 1fr;
  }

  .hero-card {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-summary {
    width: 100%;
  }
}
</style>
