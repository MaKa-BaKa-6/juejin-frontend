import { emailLoginApi, loginApi, registerApi } from "@/api";
import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useUserStore = defineStore(
  "user",
  () => {
    const id = ref(0);
    const token = ref("");
    const avatar = ref("");
    const username = ref("用户");
    const isLogged = ref(false);

    const hasToken = computed(() => !!token.value);

    const login = async (payload: any, isEmail: boolean, remember: boolean) => {
      const res = isEmail ? await emailLoginApi({ ...payload, remember }) : await loginApi({ ...payload, remember });
      token.value = res.access_token;
      isLogged.value = true;
      if (res.user) {
        id.value = res.user.id;
        avatar.value = res.user.avatar || "";
        username.value = res.user.username;
      }
    };
    const register = async (registerForm: any) => {
      await registerApi(registerForm);
    };

    return { id, token, avatar, username, isLogged, hasToken, login, register };
  },
  {
    persist: {
      key: "userInfo",
      pick: ["id", "avatar", "username", "isLogged"],
      storage: localStorage,
    },
  },
);
