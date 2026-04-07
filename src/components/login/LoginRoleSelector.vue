<template>
  <div class="role-selector">
    <button
      v-for="option in roleOptions"
      :key="option.value"
      type="button"
      class="role-card"
      :class="{ active: option.value === modelValue }"
      @click="$emit('update:modelValue', option.value)"
    >
      <div class="role-card-head">
        <strong>{{ option.label }}</strong>
        <span>{{ option.badge }}</span>
      </div>
      <p>{{ option.description }}</p>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { UserRole } from "@/stores/auth";

defineProps<{
  modelValue: UserRole;
}>();

defineEmits<{
  (e: "update:modelValue", value: UserRole): void;
}>();

const roleOptions: Array<{
  value: UserRole;
  label: string;
  badge: string;
  description: string;
}> = [
  {
    value: "reader",
    label: "普通用户",
    badge: "Browse",
    description: "浏览内容、参与评论，适合体验站点的前台流程。",
  },
  {
    value: "creator",
    label: "创作者",
    badge: "Create",
    description: "进入创作者后台，管理内容、草稿与数据概览。",
  },
  {
    value: "admin",
    label: "管理员",
    badge: "Manage",
    description: "拥有创作者后台与管理权限，用于验证高权限链路。",
  },
];
</script>

<style scoped>
.role-selector {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.role-card {
  padding: 14px 14px 13px;
  border: 1px solid #e5e6eb;
  border-radius: 18px;
  background: #fff;
  text-align: left;
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    background-color 0.22s ease;
}

.role-card:hover {
  transform: translateY(-2px);
  border-color: rgba(30, 128, 255, 0.34);
  box-shadow: 0 12px 28px rgba(30, 128, 255, 0.08);
}

.role-card.active {
  border-color: #1e80ff;
  background:
    linear-gradient(180deg, rgba(30, 128, 255, 0.1), rgba(30, 128, 255, 0.02)),
    #fff;
  box-shadow: 0 14px 32px rgba(30, 128, 255, 0.12);
}

.role-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.role-card-head strong {
  color: #1d2129;
  font-size: 15px;
  font-weight: 600;
}

.role-card-head span {
  color: #1e80ff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.role-card p {
  margin: 10px 0 0;
  color: #86909c;
  font-size: 12px;
  line-height: 1.65;
}

@media (max-width: 768px) {
  .role-selector {
    grid-template-columns: 1fr;
  }
}
</style>
