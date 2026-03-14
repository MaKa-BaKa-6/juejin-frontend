<template>
  <div class="min-vh-100" style="background: #f2f3f5">
    <FrontHeader></FrontHeader>
    <main class="container py-3">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
import FrontHeader from "../components/FrontHeader.vue";
</script>
