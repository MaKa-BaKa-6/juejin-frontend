<template>
  <div class="row g-4 ">
    <aside class="col-lg-2 d-none d-lg-block">
      <div class="bg-white rounded p-2 sticky-top" style="top: 20px;">
        <ul class="list-unstyled m-0">
          <li
            class="d-flex align-items-center gap-2 px-3 py-2 rounded cursor-pointer transition-all"
            v-for="item in categories"
            :key="item.id"
            :class="activeCategory === item.name ? 'text-primary bg-active' : 'text-secondary menu-item'"
            @click="selectCategory(item.name)"
          >
            <el-icon><component :is="item.icon" /></el-icon>{{ item.name }}
          </li>
        </ul>
      </div>
    </aside>

    <main class="col-12 col-lg-7">
      <el-skeleton :row="5" animated class="bg-white p-4 rounded" v-if="initLoading"></el-skeleton>
      <div class="bg-white rounded" v-else>
        <div class="d-flex align-items-center gap-2 p-3 border-bottom">
          <span
            class="text-dark cursor-pointer fw-medium sort-tab"
            :class="activeSort === 'recommend' ? 'active-sort' : 'text-secondary'"
            @click="switchSort('recommend')"
            >推荐</span
          >
          <el-divider direction="vertical"></el-divider>
          <span class="text-secondary cursor-pointer sort-tab" :class="activeSort === 'latest' ? 'active-sort' : 'text-secondary'" @click="switchSort('latest')"
            >最新</span
          >
        </div>
        <ArticleCard v-for="item in articles" :key="item.id" :article="item" @click="$router.push(`/article/${item.id}`)"></ArticleCard>
        <div class="text-center py-4 text-secondary" style="font-size: 13px">
          <span v-if="hasMore">
            <el-icon class="is-loading"><Loading /></el-icon> 加载中...
          </span>
          <span v-else>没有更多数据了</span>
        </div>
      </div>
    </main>

    <aside class="col-lg-3 d-none d-lg-block">
      <div class="bg-white rounded p-3 mb-4 sticky-top" style="top: 20px;">
        <div class="mb-3 border-bottom pb-2">
          <span class="fw-medium text-dark d-flex align-items-center gap-1">
            <el-icon class="text-danger"><Trophy /></el-icon> 文章榜
          </span>
        </div>
        <ul class="list-unstyled m-0">
          <li v-for="(item, index) in rankings" :key="item.id" class="d-flex align-items-center mb-3 cursor-pointer ranking-active">
            <span class="me-2 fw-bold" :class="index < 3 ? 'text-danger' : 'text-secondary'" style="width: 20px; text-align: center; font-style: italic">{{
              index + 1
            }}</span>
            <span class="text-truncate text-dark" style="font-size: 14px; flex: 1">{{ item.title }}</span>
          </li>
        </ul>
      </div>
    </aside>
  </div>
</template>
<script setup lang="ts">
import { getCategoriesApi, getExploreArticlesApi, getArticleRankingApi } from "@/api";
import type { ArticleExplore, Category, ArticleRanking } from "@/api/types";
import ArticleCard from "@/components/ArticleCard.vue";
import { onMounted, onUnmounted, ref } from "vue";

const articles = ref<ArticleExplore[]>([]);
const categories = ref<Category[]>([]);
const activeCategory = ref("综合");
const rankings = ref<ArticleRanking[]>([]);
const loading = ref(false);
const initLoading = ref(true);
const hasMore = ref(true);
const offset = ref(0);
const limit = ref(19);
const activeSort = ref("recommend");

// 加载数据并判断数据是否全部加载完毕
const loadMore = async () => {
  if (loading.value || !hasMore.value) return;
  loading.value = true;
  try {
    const params = {
      category: activeCategory.value,
      sort: activeSort.value,
      offset: offset.value,
      limit: limit.value,
    };
    const res = await getExploreArticlesApi(params);
    if (res.length < limit.value) hasMore.value = false;
    articles.value.push(...res);
    offset.value += limit.value;
    limit.value = 10;
  } finally {
    loading.value = false;
  }
};
// 滚动底部请求数据
const handleScroll = () => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const clientHeight = document.documentElement.clientHeight;
  const scrollHeight = document.documentElement.scrollHeight;
  if (scrollTop + clientHeight >= scrollHeight - 50) loadMore();
};
const resetAndFetch = () => {
  articles.value = [];
  offset.value = 0;
  limit.value = 20;
  hasMore.value = true;
  loadMore();
};
// 左侧边栏点击
const selectCategory = (catName: string) => {
  if (activeCategory.value === catName) return;
  activeCategory.value = catName;
  resetAndFetch();
};
const switchSort = (sortType: string) => {
  if (activeSort.value === sortType) return;
  activeSort.value = sortType;
  resetAndFetch();
};

onMounted(async () => {
  try {
    categories.value = await getCategoriesApi();
    rankings.value = await getArticleRankingApi();
    await loadMore();
  } finally {
    initLoading.value = false;
  }
  window.addEventListener("scroll", handleScroll);
});
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
.transition-all {
  transition: all 0.2s ease-in-out;
}
.bg-active {
  background-color: #e8f3ff;
}
.menu-item:hover {
  background-color: #f2f3f5 !important;
  color: #1e80ff !important;
}
.ranking-active:hover span.text-dark {
  color: #1e80ff !important;
}
.sort-tab {
  font-size: 15px;
  position: relative;
}
.active-sort {
  color: #1e80ff;
  font-weight: 500;
}
.active-sort::after {
  content: "";
  position: absolute;
  bottom: -16px;
  left: 25%;
  width: 50%;
  height: 3px;
  background: #1e80ff;
  border-radius: 2px;
}
</style>
