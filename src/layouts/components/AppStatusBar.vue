<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import { Loading, Tickets, Close } from '@element-plus/icons-vue'

const appStore = useAppStore()

const emit = defineEmits<{
  (e: 'open-async'): void
  (e: 'open-sync-logs'): void
}>()
</script>

<template>
  <footer v-if="appStore.showStatusBar" class="app-statusbar">
    <div class="status-left">
      <span class="status-link" @click="emit('open-async')">
        <el-icon :size="13"><Loading /></el-icon>
        <span>异步调用</span>
        <span v-if="appStore.asyncTasks.some((t) => t.status === 'running')" class="running-dot"></span>
      </span>
      <span class="status-link" @click="emit('open-sync-logs')">
        <el-icon :size="13"><Tickets /></el-icon>
        <span>同步调用日志</span>
      </span>
    </div>

    <div class="status-right">
      <span class="version-text">版本 {{ appStore.softwareVersion }}</span>
      <el-icon class="close-bar-btn" :size="13" title="隐藏底部状态栏" @click="appStore.showStatusBar = false">
        <Close />
      </el-icon>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.app-statusbar {
  height: var(--i2-statusbar-height);
  background: #ffffff;
  border-top: 1px solid var(--i2-border-color);
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  flex-shrink: 0;
}

.status-left {
  display: flex;
  align-items: center;
  gap: 18px;
}

.status-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--i2-primary);
  cursor: pointer;
  user-select: none;

  &:hover {
    text-decoration: underline;
  }
}

.running-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
  display: inline-block;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #4e5969;
}

.close-bar-btn {
  cursor: pointer;
  color: #86909c;

  &:hover {
    color: #303133;
  }
}
</style>
