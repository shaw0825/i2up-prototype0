<script setup lang="ts">
import type { NodeRoleType } from '@/types/node'

defineProps<{
  roles: NodeRoleType[]
}>()

const roleLabelMap: Record<NodeRoleType, string> = {
  control: '控制节点 / 管理角色',
  backup: '备端 / 灾备节点',
  storage: '存储介质节点',
  agent: '生产端 / 客户端代理',
}
</script>

<template>
  <div class="node-role-icons">
    <el-tooltip
      v-for="role in roles"
      :key="role"
      :content="roleLabelMap[role]"
      placement="top"
      :show-after="200"
    >
      <span class="role-badge" :class="`is-${role}`">
        <!-- Control server icon -->
        <svg v-if="role === 'control'" viewBox="0 0 18 16" fill="none">
          <rect x="1.5" y="2" width="15" height="9.5" rx="1.2" stroke="currentColor" stroke-width="1.3" />
          <path d="M5.5 14H12.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
          <path d="M9 11.5V14" stroke="currentColor" stroke-width="1.3" />
          <path d="M4.5 5.2H13.5M4.5 7.8H10.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        </svg>
        <!-- Backup/worker node icon -->
        <svg v-else-if="role === 'backup'" viewBox="0 0 18 16" fill="none">
          <rect x="2" y="2" width="6" height="12" rx="1" stroke="currentColor" stroke-width="1.2" />
          <rect x="10" y="2" width="6" height="12" rx="1" stroke="currentColor" stroke-width="1.2" />
          <circle cx="5" cy="5" r="0.8" fill="currentColor" />
          <circle cx="13" cy="5" r="0.8" fill="currentColor" />
          <path d="M3.8 10.5H6.2M11.8 10.5H14.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        </svg>
        <!-- Storage node icon -->
        <svg v-else-if="role === 'storage'" viewBox="0 0 18 16" fill="none">
          <rect x="2" y="2.2" width="14" height="3.6" rx="1" stroke="currentColor" stroke-width="1.2" />
          <rect x="2" y="6.8" width="14" height="3.6" rx="1" stroke="currentColor" stroke-width="1.2" />
          <rect x="2" y="11.4" width="14" height="3.4" rx="1" stroke="currentColor" stroke-width="1.2" />
          <circle cx="13.2" cy="4" r="0.7" fill="currentColor" />
          <circle cx="13.2" cy="8.6" r="0.7" fill="currentColor" />
        </svg>
        <!-- Agent / DB host icon -->
        <svg v-else viewBox="0 0 18 16" fill="none">
          <rect x="2" y="2.5" width="14" height="11" rx="1.4" stroke="currentColor" stroke-width="1.2" />
          <circle cx="9" cy="8" r="2.6" stroke="currentColor" stroke-width="1.2" />
          <circle cx="9" cy="8" r="0.8" fill="currentColor" />
        </svg>
      </span>
    </el-tooltip>
  </div>
</template>

<style scoped lang="scss">
.node-role-icons {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 16px;
  color: #4f9cf9;
  cursor: pointer;
  transition: transform 0.15s ease, color 0.15s ease;

  svg {
    width: 16px;
    height: 15px;
  }

  &:hover {
    color: var(--i2-primary);
    transform: translateY(-1px);
  }
}
</style>
