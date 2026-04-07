<template>
  <section class="scene-panel">
    <div class="scene-badge">稀土掘金 · 创作工作台</div>
    <div class="scene-copy">
      <h2>把登录入口，做得像真正的产品首页。</h2>
      <p>延续掘金的克制蓝白基调，把登录、角色选择和权限提示收在一块，进入后台之前就先建立清晰的产品感。</p>
    </div>

    <div class="scene-glow scene-glow-top"></div>
    <div class="scene-glow scene-glow-bottom"></div>

    <div class="scene-stats">
      <div class="stat-card">
        <strong>3 种角色</strong>
        <span>用户、创作者、管理员</span>
      </div>
      <div class="stat-card">
        <strong>RBAC 控制</strong>
        <span>按角色 + 权限点进行访问拦截</span>
      </div>
      <div class="stat-card">
        <strong>轻量接入</strong>
        <span>后续替换真实登录接口即可</span>
      </div>
    </div>

    <div class="preview-card">
      <div class="preview-top">
        <span class="preview-dot"></span>
        <span class="preview-dot"></span>
        <span class="preview-dot"></span>
      </div>
      <div class="preview-main">
        <div class="preview-column">
          <span class="preview-label">角色视角</span>
          <strong>创作者</strong>
          <p>创作台、数据概览、发布入口</p>
        </div>
        <div class="preview-divider"></div>
        <div class="preview-list">
          <div class="preview-item">
            <span>dashboard.view</span>
            <b>允许</b>
          </div>
          <div class="preview-item">
            <span>article.publish</span>
            <b>允许</b>
          </div>
          <div class="preview-item">
            <span>user.manage</span>
            <b class="is-muted">仅管理员</b>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.scene-panel {
  position: relative;
  overflow: hidden;
  min-height: 620px;
  padding: 48px 42px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.28), transparent 34%),
    linear-gradient(160deg, #1e80ff 0%, #1171ee 48%, #0f5bd3 100%);
  color: #fff;
  box-shadow: 0 24px 60px rgba(17, 69, 148, 0.22);
}

.scene-badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(12px);
  font-size: 13px;
  letter-spacing: 0.08em;
}

.scene-copy {
  position: relative;
  z-index: 1;
  max-width: 480px;
  margin-top: 28px;
}

.scene-copy h2 {
  margin: 0;
  font-size: clamp(32px, 4vw, 48px);
  line-height: 1.15;
  font-weight: 700;
}

.scene-copy p {
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.84);
  font-size: 15px;
  line-height: 1.75;
}

.scene-stats {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: 36px;
}

.stat-card {
  padding: 18px 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 20px;
  background: rgba(8, 39, 95, 0.18);
  backdrop-filter: blur(14px);
}

.stat-card strong {
  display: block;
  font-size: 18px;
  font-weight: 600;
}

.stat-card span {
  display: block;
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 13px;
  line-height: 1.6;
}

.preview-card {
  position: relative;
  z-index: 1;
  margin-top: 40px;
  padding: 20px 22px 22px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(16px);
}

.preview-top {
  display: flex;
  gap: 8px;
}

.preview-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.38);
}

.preview-main {
  display: grid;
  grid-template-columns: 1.1fr auto 1fr;
  gap: 20px;
  margin-top: 18px;
}

.preview-column strong {
  display: block;
  margin-top: 10px;
  font-size: 24px;
  font-weight: 700;
}

.preview-column p {
  margin: 10px 0 0;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.7;
  font-size: 14px;
}

.preview-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 0.1em;
}

.preview-divider {
  width: 1px;
  background: rgba(255, 255, 255, 0.14);
}

.preview-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
}

.preview-item span {
  color: rgba(255, 255, 255, 0.74);
}

.preview-item b {
  color: #fff;
  font-size: 12px;
}

.preview-item .is-muted {
  color: rgba(255, 255, 255, 0.58);
}

.scene-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(18px);
  opacity: 0.48;
}

.scene-glow-top {
  top: -60px;
  right: -10px;
  width: 220px;
  height: 220px;
  background: rgba(255, 255, 255, 0.24);
}

.scene-glow-bottom {
  bottom: -90px;
  left: -40px;
  width: 240px;
  height: 240px;
  background: rgba(126, 214, 255, 0.32);
}

@media (max-width: 992px) {
  .scene-panel {
    min-height: auto;
    padding: 32px 24px;
  }

  .scene-stats,
  .preview-main {
    grid-template-columns: 1fr;
  }

  .preview-divider {
    width: 100%;
    height: 1px;
  }
}
</style>
