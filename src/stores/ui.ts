import { ref } from "vue";
import { defineStore } from "pinia";

interface OpenLoginModalOptions {
  redirect?: string;
}

export const useUiStore = defineStore("ui", () => {
  const loginModalVisible = ref(false);
  const loginRedirect = ref("");

  const openLoginModal = (options?: OpenLoginModalOptions) => {
    loginRedirect.value = options?.redirect || "";
    loginModalVisible.value = true;
  };

  const closeLoginModal = () => {
    loginModalVisible.value = false;
    loginRedirect.value = "";
  };

  return {
    loginModalVisible,
    loginRedirect,
    openLoginModal,
    closeLoginModal,
  };
});
