<template>
  <Teleport to="body">
    <transition name="login-fade">
      <div v-if="uiStore.loginModalVisible" class="login-overlay" @click.self="handleClose">
        <div class="login-modal">
          <button type="button" class="close-button" aria-label="关闭登录弹窗" @click="handleClose">
            <el-icon><Close /></el-icon>
          </button>

          <header class="login-header">
            <h2>登录掘金畅享更多权益</h2>
          </header>

          <div class="login-body">
            <section class="login-panel">
              <h3>验证码登录 / 注册</h3>

              <div class="phone-field">
                <button type="button" class="country-button">
                  <span>+86</span>
                  <el-icon><ArrowDown /></el-icon>
                </button>
                <input v-model.trim="form.phone" type="text" maxlength="11" placeholder="请输入手机号" />
              </div>

              <div class="code-field">
                <input v-model.trim="form.code" type="text" maxlength="6" placeholder="请输入验证码" />
                <button type="button" class="code-button" :disabled="!canSendCode || countingDown" @click="handleSendCode">
                  {{ countingDown ? `${countdown}s后重发` : "获取验证码" }}
                </button>
              </div>

              <button type="button" class="submit-button" @click="handleLogin">登录 / 注册</button>

              <div class="other-row">
                <div class="other-login">
                  <span>其它登录：</span>
                  <button type="button" class="icon-circle weibo">微</button>
                  <button type="button" class="icon-circle wechat">微</button>
                  <button type="button" class="icon-circle github">G</button>
                </div>
                <button type="button" class="password-link">密码登录</button>
              </div>

              <div class="role-row">
                <span>体验身份：</span>
                <button
                  v-for="option in roleOptions"
                  :key="option.value"
                  type="button"
                  class="role-pill"
                  :class="{ active: form.role === option.value }"
                  @click="form.role = option.value"
                >
                  {{ option.label }}
                </button>
              </div>
            </section>

            <section class="qrcode-panel">
              <div class="qrcode-title">
                <strong>扫码登录</strong>
                <span>(6.4.1及以上版本支持)</span>
              </div>

              <div class="qrcode-box">
                <div class="qrcode-grid">
                  <template v-for="(filled, index) in qrCells" :key="index">
                    <span :class="{ filled }"></span>
                  </template>
                </div>
                <div class="qrcode-badge">
                  <div class="badge-square">
                    <el-icon><Select /></el-icon>
                  </div>
                </div>
              </div>

              <div class="app-copy">
                <div>打开 <span>稀土掘金APP</span></div>
                <p>点击“我-左上角扫一扫”登录</p>
              </div>
            </section>
          </div>

          <footer class="login-footer">
            注册登录即表示同意
            <a href="javascript:void(0)">用户协议</a>
            和
            <a href="javascript:void(0)">隐私政策</a>
          </footer>
        </div>
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useUiStore } from "@/stores/ui";
import type { UserRole } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const uiStore = useUiStore();

const form = reactive<{
  phone: string;
  code: string;
  role: UserRole;
}>({
  phone: "",
  code: "",
  role: "creator",
});

const roleOptions: Array<{ value: UserRole; label: string }> = [
  { value: "reader", label: "普通用户" },
  { value: "creator", label: "创作者" },
  { value: "admin", label: "管理员" },
];

const qrPattern = [
  "111111100100101111111",
  "100000101011001000001",
  "101110101100101011101",
  "101110100111101011101",
  "101110101010101011101",
  "100000101001001000001",
  "111111101010101111111",
  "000000000111000000000",
  "110011101001011010111",
  "010001011111100010010",
  "111100101011001111001",
  "001011011101110010110",
  "110101100010101101101",
  "000000001101100000100",
  "111111100001011001111",
  "100000101110010100010",
  "101110101001011101110",
  "101110100111110001101",
  "101110101100010110011",
  "100000101011001000111",
  "111111101110101101001",
];

const qrCells = qrPattern.flatMap((row) => row.split("").map((cell) => cell === "1"));

const countdown = ref(60);
const countingDown = ref(false);
let timer: number | null = null;

const canSendCode = computed(() => /^1\d{10}$/.test(form.phone));

const resetForm = () => {
  form.phone = "";
  form.code = "";
  form.role = "creator";
};

const stopTimer = () => {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  countingDown.value = false;
  countdown.value = 60;
};

const handleSendCode = () => {
  if (!canSendCode.value) {
    ElMessage.warning("请输入正确的手机号");
    return;
  }
  form.code = "123456";
  countingDown.value = true;
  countdown.value = 60;
  timer = window.setInterval(() => {
    countdown.value -= 1;
    if (countdown.value <= 0) stopTimer();
  }, 1000);
  ElMessage.success("演示验证码已自动填入：123456");
};

const handleClose = () => {
  uiStore.closeLoginModal();
};

const handleLogin = async () => {
  if (!/^1\d{10}$/.test(form.phone)) {
    ElMessage.warning("请输入正确的手机号");
    return;
  }
  if (!/^\d{6}$/.test(form.code)) {
    ElMessage.warning("请输入 6 位验证码");
    return;
  }

  authStore.login({
    account: form.phone,
    password: form.code,
    role: form.role,
  });

  ElMessage.success("登录成功");
  const redirect = uiStore.loginRedirect;
  uiStore.closeLoginModal();
  resetForm();

  if (redirect) await router.push(redirect);
};

watch(
  () => uiStore.loginModalVisible,
  (visible) => {
    document.body.style.overflow = visible ? "hidden" : "";
    if (!visible) {
      stopTimer();
      resetForm();
    }
  },
  { immediate: true },
);

const handleEsc = (event: KeyboardEvent) => {
  if (event.key === "Escape" && uiStore.loginModalVisible) {
    handleClose();
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleEsc);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleEsc);
  document.body.style.overflow = "";
  stopTimer();
});
</script>

<style scoped>
.login-fade-enter-active,
.login-fade-leave-active {
  transition: opacity 0.22s ease;
}

.login-fade-enter-from,
.login-fade-leave-to {
  opacity: 0;
}

.login-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(17, 24, 39, 0.42);
  backdrop-filter: blur(3px);
}

.login-modal {
  position: relative;
  width: min(844px, 100%);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.22);
  overflow: hidden;
  animation: modal-rise 0.24s ease;
}

@keyframes modal-rise {
  from {
    transform: translateY(8px) scale(0.985);
  }
  to {
    transform: translateY(0) scale(1);
  }
}

.close-button {
  position: absolute;
  top: 24px;
  right: 24px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 22px;
}

.login-header {
  padding: 28px 36px 24px;
  border-bottom: 1px solid #f1f3f5;
}

.login-header h2 {
  margin: 0;
  color: #1d2129;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
}

.login-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px;
}

.login-panel,
.qrcode-panel {
  padding: 28px 36px 30px;
}

.login-panel {
  border-right: 1px solid #f1f3f5;
}

.login-panel h3 {
  margin: 0 0 22px;
  color: #1d2129;
  font-size: 18px;
  font-weight: 700;
}

.phone-field,
.code-field {
  display: grid;
  align-items: center;
  border: 1px solid #e4e6eb;
  border-radius: 6px;
  background: #fff;
}

.phone-field {
  grid-template-columns: 112px 1fr;
}

.code-field {
  grid-template-columns: 1fr 136px;
  margin-top: 16px;
}

.country-button,
.phone-field input,
.code-field input,
.code-button {
  height: 50px;
  border: none;
  background: transparent;
}

.country-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 14px;
  color: #1d2129;
  border-right: 1px solid #f1f3f5;
  font-size: 16px;
}

.phone-field input,
.code-field input {
  width: 100%;
  padding: 0 16px;
  color: #1d2129;
  font-size: 16px;
  outline: none;
}

.phone-field:focus-within,
.code-field:focus-within {
  border-color: #1e80ff;
  box-shadow: 0 0 0 2px rgba(30, 128, 255, 0.08);
}

.phone-field input::placeholder,
.code-field input::placeholder {
  color: #c2c8d1;
}

.code-button {
  padding: 0 16px;
  color: #1e80ff;
  font-size: 16px;
  font-weight: 600;
}

.code-button:disabled {
  color: #b6beca;
}

.submit-button {
  width: 100%;
  height: 46px;
  margin-top: 34px;
  border: none;
  border-radius: 6px;
  background: linear-gradient(180deg, #1e80ff, #1171ee);
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

.other-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 26px;
}

.other-login {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #4e5969;
  font-size: 15px;
}

.icon-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}

.weibo {
  background: #ff6b59;
}

.wechat {
  background: #37c95f;
}

.github {
  background: #1f2937;
}

.password-link {
  border: none;
  background: transparent;
  color: #4e5969;
  font-size: 15px;
}

.role-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 26px;
  color: #86909c;
  font-size: 13px;
}

.role-pill {
  padding: 5px 12px;
  border: 1px solid #e5e6eb;
  border-radius: 999px;
  background: #f7f8fa;
  color: #4e5969;
  font-size: 12px;
}

.role-pill.active {
  border-color: #1e80ff;
  background: #e8f3ff;
  color: #1e80ff;
}

.qrcode-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.qrcode-title strong {
  color: #1d2129;
  font-size: 18px;
}

.qrcode-title span {
  color: #94a3b8;
  font-size: 13px;
}

.qrcode-box {
  position: relative;
  width: 178px;
  height: 178px;
  margin-top: 26px;
  padding: 14px;
  border: 1px solid #e5e6eb;
  border-radius: 8px;
  background: #fff;
}

.qrcode-grid {
  display: grid;
  grid-template-columns: repeat(21, 1fr);
  gap: 1px;
  width: 100%;
  height: 100%;
}

.qrcode-grid span {
  background: #fff;
}

.qrcode-grid .filled {
  background: #111827;
}

.qrcode-badge {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.badge-square {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 4px solid #fff;
  border-radius: 10px;
  background: #1e80ff;
  color: #fff;
  font-size: 28px;
  box-shadow: 0 8px 20px rgba(30, 128, 255, 0.24);
}

.app-copy {
  margin-top: 24px;
  color: #4e5969;
  font-size: 14px;
  line-height: 1.8;
}

.app-copy span {
  color: #1e80ff;
  font-weight: 600;
}

.app-copy p {
  margin: 4px 0 0;
  color: #86909c;
}

.login-footer {
  padding: 18px 36px 26px;
  color: #86909c;
  font-size: 14px;
  text-align: center;
}

.login-footer a {
  color: #1e80ff;
  text-decoration: none;
}

@media (max-width: 820px) {
  .login-body {
    grid-template-columns: 1fr;
  }

  .login-panel {
    border-right: none;
    border-bottom: 1px solid #f1f3f5;
  }

  .qrcode-panel {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

@media (max-width: 640px) {
  .login-overlay {
    padding: 12px;
  }

  .login-header,
  .login-panel,
  .qrcode-panel,
  .login-footer {
    padding-left: 20px;
    padding-right: 20px;
  }

  .phone-field {
    grid-template-columns: 96px 1fr;
  }

  .code-field {
    grid-template-columns: 1fr 112px;
  }

  .other-row {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
