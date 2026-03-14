<template>
  <div class="d-flex cursor-pointer p-3 border-bottom article-item gap-4">
    <div class="flex-grow-1 overflow-hidden d-flex flex-column justify-content-between">
      <div>
        <h3 class="fs-6 fw-bold text-dark text-truncate">{{ article.title }}</h3>
        <p class="text-secondary m-0 text-truncate mb-1" style="font-size: 13px">{{ article.summary }}</p>
      </div>
      <div class="d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-md-3 gap-2 text-secondary" style="font-size: 13px">
          <span>{{ article.author }}</span>
          <span class="d-flex align-items-center gap-1">
            <el-icon><View></View></el-icon>{{ article.views }}
          </span>
          <span class="d-flex align-items-center gap-1">
            <el-icon><Pointer></Pointer></el-icon>{{ article.likes }}
          </span>
        </div>
        <div class="d-sm-flex gap-2 d-none">
          <span class="label" v-for="item in article.tags">{{ item }}</span>
        </div>
      </div>
    </div>
    <el-image :src="article.cover" fit="cover" class="rounded flex-shrink-0" style="height: 75px; width: 100px" v-if="article.cover"></el-image>
  </div>
</template>
<script setup lang="ts">
import type { ArticleExplore } from "@/api/types";
defineProps<{ article: ArticleExplore }>();
</script>

<style scoped>
.article-item:hover {
  background-color: #fafafa;
}
.label {
  background-color: #f2f3f5;
  color: #86909c;
  padding: 2px 8px;
  border-radius: 2px;
  font-size: 12px;
}
</style>
