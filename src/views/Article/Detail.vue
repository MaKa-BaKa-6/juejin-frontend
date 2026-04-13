<template>
  <div class="row g-4 position-relative" v-if="article">
    <!-- 左侧边栏 -->
    <div class="col-lg-1 d-none d-lg-block position-relative">
      <div class="sticky-top d-flex flex-column gap-3" style="top: 80px">
        <el-badge :value="article.likes_count" class="action-badge" :hidden="!article.likes_count" type="info">
          <div class="action-item">
            <el-icon>
              <Pointer />
            </el-icon>
          </div>
        </el-badge>
        <el-badge :value="article.comments_count" class="action-badge" :hidden="!article.comments_count" type="info">
          <div class="action-item">
            <el-icon>
              <ChatDotRound />
            </el-icon>
          </div>
        </el-badge>
        <div class="action-item">
          <el-icon>
            <Star />
          </el-icon>
        </div>
      </div>
    </div>

    <!-- 中间主内容与评论区 -->
    <div class="col-12 col-lg-8">
      <div class="bg-white p-4 rounded mb-3">
        <h1 class="article-title mb-4 fw-bold">{{ article.title }}</h1>
        <div class="d-flex align-items-center justify-content-between mb-4">
          <div class="d-flex align-items-center gap-3">
            <div class="text-secondary d-flex gap-4" style="font-size: 13px">
              <span class="text-secondary-emphasis">{{ article.user.username }}</span>
              <span>{{ article.publish_time }}</span>
              <span><el-icon>
                  <View />
                </el-icon> {{ article.views_count }}</span>
            </div>
          </div>
        </div>

        <MdPreview :editorId="previewId" :modelValue="article.content" />

        <div class="mt-5 d-flex align-items-center gap-3">
          <span class="text-secondary" style="font-size: 14px">标签：</span>
          <el-tag v-for="tag in article.tags" :key="tag" type="info">{{ tag }}</el-tag>
        </div>
      </div>

      <CommentSection :articleId="articleId" :commentsCount="article.comments_count"
        @comment-added="article.comments_count++"></CommentSection>
    </div>

    <!-- 右侧边栏 -->
    <div class="col-12 col-lg-3 d-none d-lg-block">
      <!-- 作者 -->
      <div class="bg-white p-3 rounded mb-3">
        <div class="d-flex align-items-center gap-3 mb-3 border-bottom pb-3">
          <el-avatar :src="article.user.avatar" :size="48" />
          <div>
            <div class="text-dark mb-1">
              {{ article.user.username }}
            </div>
            <div class="text-secondary" style="font-size: 13px">公众号 @{{ article.user.username }}</div>
          </div>
        </div>
        <div class="d-flex justify-content-between text-center mb-4 px-2">
          <div class="d-flex flex-column align-items-center">
            <div class="fs-6 text-dark mb-1">{{ article.user.article_count }}</div>
            <div class="text-secondary" style="font-size: 12px">文章</div>
          </div>
          <div class="d-flex flex-column align-items-center">
            <div class="fs-6 text-dark mb-1">{{ formatNum(article.user.total_views) }}</div>
            <div class="text-secondary" style="font-size: 12px">阅读</div>
          </div>
          <div class="d-flex flex-column align-items-center">
            <div class="fs-6 text-dark mb-1">{{ article.user.fans_count }}</div>
            <div class="text-secondary" style="font-size: 12px">粉丝</div>
          </div>
        </div>
        <button type="button" class="btn btn-primary w-100" size="large">关注</button>
      </div>

      <!-- 目录 -->
      <div class="bg-white p-3 rounded sticky-top" style="top: 80px">
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-2">
          <span class="fw-medium text-dark">目录</span>
        </div>
        <MdCatalog :editorId="previewId" :scrollElement="scrollElement" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import CommentSection from "@/components/CommentSection.vue";
import { getArticleDetailApi } from "@/api";
import type { ArticleDetail } from "@/api/types";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { MdPreview, MdCatalog } from "md-editor-v3";
import "md-editor-v3/lib/preview.css";

const route = useRoute();
const articleId = route.params.id as string;
const article = ref<ArticleDetail | null>(null);
const previewId = "preview-only";
const scrollElement = document.documentElement;
console.log("🚀 ~ scrollElement:", scrollElement)

const formatNum = (num: number) => (num >= 1000 ? Math.floor(num / 1000) + "k" : num);

onMounted(async () => {
  try {
    article.value = await getArticleDetailApi(articleId);
  } catch (err) { }
});
</script>

<style scoped>
.article-title {
  font-size: 32px;
  color: #1d2129;
  line-height: 1.4;
}

.action-item {
  width: 48px;
  height: 48px;
  background: #fff;
  border-radius: 50%;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #86909c;
  cursor: pointer;
  transition: all 0.3s;
}

.action-item:hover {
  color: #1e80ff;
}

.comment-input :deep(.el-textarea__inner) {
  background-color: #f2f3f5;
  border: 1px solid #f2f3f5;
  box-shadow: none;
}

.comment-input :deep(.el-textarea__inner:focus) {
  background-color: #fff;
  border: 1px solid #1e80ff;
}

.hover-primary:hover {
  color: #1e80ff !important;
}
</style>
