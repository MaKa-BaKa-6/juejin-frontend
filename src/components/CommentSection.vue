<template>
  <!-- 评论区 -->
  <!-- 评论输入框 -->
  <div id="comment-section" class="bg-white p-4 rounded mb-5">
    <h4 class="mb-4 fs-5 fw-bold text-dark">评论 {{ commentsCount }}</h4>
    <div class="d-flex gap-3 mb-4">
      <el-avatar :src="defaultAvatar" :size="40" />
      <div class="flex-grow-1">
        <div v-if="!isLogged" class="not-logged-box d-flex justify-content-center align-items-center rounded bg-light py-4">
          <button type="button" class="btn btn-primary" @click="uiStore.openLoginModal()">登录 / 注册</button>
          <span class="ms-3 text-secondary">即可发布评论！</span>
        </div>
        <div v-else>
          <el-input v-model="commentText" type="textarea" :rows="3" placeholder="输入评论" class="comment-input" />
          <div class="d-flex justify-content-end mt-2">
            <button type="button" class="btn btn-primary" :disabled="!commentText">发表评论</button>
          </div>
        </div>
      </div>
    </div>

    <div class="d-flex gap-4 border-bottom pb-3 mb-4 text-secondary" style="font-size: 15px">
      <span
        class="cursor-pointer transition-all"
        :class="activeCommentSort === 'hot' ? 'text-primary fw-medium' : 'hover-primary'"
        @click="switchCommentSort('hot')"
        >最热</span
      >
      <el-divider direction="vertical" />
      <span
        class="cursor-pointer transition-all"
        :class="activeCommentSort === 'latest' ? 'text-primary fw-medium' : 'hover-primary'"
        @click="switchCommentSort('latest')"
        >最新</span
      >
    </div>

    <!-- 评论列表 -->
    <div class="comments-list">
      <div class="d-flex gap-3 mb-4" v-for="item in comments.slice(0, visibleCount)" :key="item.id">
        <el-avatar :src="item.user.avatar" :size="40" class="flex-shrink-0" />
        <div class="flex-grow-1 border-bottom pb-4">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <div class="text-secondary d-flex align-items-center" style="font-size: 15px">
              {{ item.user.username }}
            </div>
            <span v-if="item.likes > 20" class="text-danger ms-2" style="font-size: 12px; font-weight: bold; font-style: italic">热评✨</span>
          </div>
          <p class="text-dark my-2" style="font-size: 15px; line-height: 1.6">{{ item.content }}</p>
          <div class="d-flex align-items-center text-secondary mb-3" style="font-size: 14px">
            <span class="me-4">{{ item.time }}</span>
            <span class="cursor-pointer hover-primary d-flex align-items-center gap-1 me-4">
              <el-icon size="16"><Pointer /></el-icon> {{ item.likes > 0 ? item.likes : "点赞" }}
            </span>
            <span class="cursor-pointer hover-primary d-flex align-items-center gap-1">
              <el-icon size="16"><ChatDotRound /></el-icon> 回复
            </span>
          </div>

          <!-- 嵌套回复 -->
          <div class="replies-wrapper mt-3" v-if="item.replies && item.replies.length > 0">
            <div class="reply-item d-flex gap-2 mb-3" v-for="reply in item.replies.slice(0, item.visibleReplyCount)" :key="reply.id">
              <el-avatar :src="reply.user.avatar" :size="24" class="flex-shrink-0 mt-1" />
              <div class="flex-grow-1">
                <div style="font-size: 14px; line-height: 1.6">
                  <span class="text-secondary">{{ reply.user.username }}</span>
                  <template v-if="reply.reply_to_user && reply.reply_to_user.id !== item.user.id">
                    <span class="mx-1 text-secondary">回复</span>
                    <span class="text-secondary">{{ reply.reply_to_user.username }}</span>
                  </template>
                  <span class="text-dark"> : {{ reply.content }}</span>
                </div>
                <div class="d-flex align-items-center text-secondary mt-2" style="font-size: 13px">
                  <span class="me-4">{{ reply.time }}</span>
                  <span class="cursor-pointer hover-primary d-flex align-items-center gap-1 me-4">
                    <el-icon><Pointer /></el-icon> {{ reply.likes > 0 ? reply.likes : "点赞" }}
                  </span>
                  <span class="cursor-pointer hover-primary d-flex align-items-center gap-1">
                    <el-icon><ChatDotRound /></el-icon> 回复
                  </span>
                </div>
              </div>
            </div>
            <div class="mt-1">
              <span
                v-if="item.replies.length > item.visibleReplyCount"
                class="cursor-pointer text-secondary hover-primary d-inline-flex align-items-center"
                style="font-size: 14px"
                @click="item.visibleReplyCount += 5"
              >
                查看全部 {{ item.replies.length }} 条回复 <el-icon class="ms-1"><ArrowDown /></el-icon>
              </span>
              <span
                v-else-if="item.replies.length > 2"
                class="cursor-pointer text-secondary hover-primary d-inline-flex align-items-center"
                style="font-size: 14px"
                @click="item.visibleReplyCount = 2"
              >
                收起回复 <el-icon class="ms-1"><ArrowUp /></el-icon>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="comments.length > visibleCount"
      @click="visibleCount += 5"
      class="text-center bg-light text-secondary py-3 rounded mt-4 cursor-pointer hover-primary d-flex justify-content-center align-items-center gap-1"
    >
      查看全部 {{ comments.length }} 条评论 <el-icon><ArrowDown /></el-icon>
    </div>
    <div v-else-if="comments.length > 0" class="text-center text-secondary py-3 mt-4" style="font-size: 13px">没有更多评论了</div>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { getArticleCommentsApi } from "@/api";
import type { Comment } from "@/api/types";
import defaultAvatar from "@/assets/user.png";
import { ElMessage } from "element-plus";
import { useAuthStore } from "@/stores/auth";
import { useUiStore } from "@/stores/ui";

interface UIComment extends Comment {
  visibleReplyCount: number;
}

const props = defineProps<{
  articleId: string;
  commentsCount: number;
}>();
const authStore = useAuthStore();
const uiStore = useUiStore();
const isLogged = computed(() => authStore.isAuthenticated);
const comments = ref<UIComment[]>([]);
const commentText = ref("");
const visibleCount = ref(5);
const activeCommentSort = ref<"hot" | "latest">("hot");

const switchCommentSort = (sort: "hot" | "latest") => {
  if (activeCommentSort.value === sort) return;
  activeCommentSort.value = sort;
  if (sort === "hot") comments.value.sort((a, b) => b.likes - a.likes);
  else comments.value.sort((a, b) => b.id - a.id);
};

onMounted(async () => {
  try {
    const result = await getArticleCommentsApi(props.articleId);
    comments.value = result.map((item) => ({ ...item, visibleReplyCount: 2 })).sort((a, b) => b.likes - a.likes);
  } catch (err) {
    ElMessage.error("评论拉取失败");
  }
});
</script>

<style scoped>
.comment-input :deep(.el-textarea__inner) {
  background-color: #f2f3f5;
  border: 1px solid transparent;
  box-shadow: none;
  padding: 12px 16px;
  border-radius: 4px;
  transition: all 0.3s;
}
.comment-input :deep(.el-textarea__inner:focus) {
  background-color: #fff;
  border: 1px solid #1e80ff;
}
.hover-primary {
  transition: color 0.2s;
}
.hover-primary:hover {
  color: #1e80ff !important;
}
</style>
