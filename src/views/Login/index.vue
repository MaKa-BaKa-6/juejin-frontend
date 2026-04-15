<template>
  <div class="d-flex justify-content-center align-items-center vh-100 px-3 bg-light">
    <div class="bg-white p-4 p-md-5 rounded shadow-sm w-100" style="max-width: 400px">
      <div class="text-center mb-4">
        <img :src="logo" alt="" height="32" />
      </div>
      <h3 class="fs-5 fw-medium text-center mb-4" v-if="!isLogin">注册新账号</h3>
      <el-tabs class="login-tabs" v-model="loginType" v-if="isLogin">
        <el-tab-pane label="密码登录" name="password"></el-tab-pane>
        <el-tab-pane label="邮箱登录" name="email"></el-tab-pane>
      </el-tabs>
      <!-- 表单部分 -->
      <el-form @submit.prevent="onSubmit">
        <div v-if="!isLogin || loginType === 'password'">
          <el-form-item><el-input placeholder="手机号" size="large" :prefix-icon="User" v-model="form.phone"></el-input></el-form-item>
          <el-form-item
            ><el-input type="password" placeholder="密码" size="large" :prefix-icon="Lock" show-password v-model="form.password"></el-input
          ></el-form-item>
        </div>
        <div v-else>
          <el-form-item><el-input placeholder="邮箱账号" size="large" :prefix-icon="Message" v-model="emailForm.email"></el-input></el-form-item>
          <el-form-item>
            <div class="d-flex w-100 gap-2">
              <el-input placeholder="验证码" size="large" :prefix-icon="Key" v-model="emailForm.code"></el-input>
              <el-button size="large" type="primary" plain :disabled="countdown > 0" @click="sendCode" class="flex-shrink-0" style="width: 135px !important">{{
                countdown > 0 ? `${countdown}s 后重新获取` : "获取验证码"
              }}</el-button>
            </div>
          </el-form-item>
        </div>

        <div class="d-flex justify-content-between align-items-center mb-3 mt-1" v-if="isLogin">
          <el-checkbox v-model="rememberMe">记住密码</el-checkbox>
          <el-button link type="primary" style="font-size: 14px">忘记密码？</el-button>
        </div>
        <el-button type="primary" size="large" native-type="submit" class="w-100">{{ isLogin ? "登录" : "注册" }}</el-button>
      </el-form>

      <div class="text-center mt-4 text-secondary" style="font-size: 14px">
        {{ isLogin ? "没有账号？" : "已有账号？" }}
        <el-button link type="primary" @click="toggleMode">{{ isLogin ? "立即注册" : "立即登录" }}</el-button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import logo from "@/assets/vue.svg";
import { ref } from "vue";
import { User, Lock, Message, Key } from "@element-plus/icons-vue";
import { ElMessage } from "element-plus";
import { useUserStore } from "@/store/user";
import { useRouter } from "vue-router";
import { sendEmailCodeApi } from "@/api";

const userStore = useUserStore();
const loginType = ref<"password" | "email">("password");
const isLogin = ref(true);
const form = ref({
  phone: "18986610382",
  password: "123456",
});
const emailForm = ref({
  email: "1993055741@qq.com",
  code: "",
});
const countdown = ref(0);
let timer: any = null;
const rememberMe = ref(false);
const router = useRouter();

const sendCode = async () => {
  if (!emailForm.value.email) return ElMessage.warning("请输入邮箱账号");
  try {
    await sendEmailCodeApi({ email: emailForm.value.email });
    ElMessage.success("验证码发送成功，请查收邮箱");
    countdown.value = 60;
    timer = setInterval(() => {
      countdown.value--;
      if (countdown.value <= 0) clearInterval(timer);
    }, 1000);
  } catch (err: any) {
    ElMessage.error(err.message || "验证码发送失败");
  }
};

const toggleMode = () => {
  isLogin.value = !isLogin.value;
  if (!isLogin.value) loginType.value = "password";
};

const onSubmit = async () => {
  try {
    if (isLogin.value) {
      if (loginType.value === "password") {
        await userStore.login(form.value, false, rememberMe.value);
      } else {
        if (!emailForm.value.code) throw new Error("请输入验证码");
        await userStore.login(emailForm.value, true, rememberMe.value);
      }
      ElMessage.success("登录成功");
      // router.push("/");
    } else {
      await userStore.register(form.value);
      ElMessage.success("注册成功，请登录");
      isLogin.value = true; 
    }
  } catch (err: any) {
    ElMessage.error(err.message);
  }
};
</script>

<style scoped>
.login-tabs :deep(.el-tabs__item) {
  font-size: 16px;
}
</style>
