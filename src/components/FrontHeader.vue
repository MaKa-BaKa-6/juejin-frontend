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
        <div class="text-primary cursor-pointer ms-2" style="font-size: 14px" @click="$router.push('/login')" v-if="!isLogged">登录/注册</div>
        <el-avatar :src="image2" :size="30" class="cursor-pointer ms-2" v-else>user</el-avatar>
      </div>
    </div>
  </header>
</template>
<script setup lang="ts">
import image2 from "@/assets/image2.jpg";
import { computed, ref } from "vue";

const searchKey = ref("");
const isLogged = computed(() => !!localStorage.getItem("access_token"));
</script>

<style scoped></style>
