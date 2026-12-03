<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAppStore } from '@/stores/app'
import {
  HomeFilled,
  User,
  Lock,
  Bell,
  Download,
  Setting,
  QuestionFilled,
  Document,
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()

const emit = defineEmits<{
  (e: 'open-notifications'): void
  (e: 'open-node-package'): void
  (e: 'open-help'): void
}>()

const themePresets = [
  { name: '科技蓝（默认）', color: '#1882ff' },
  { name: '深海蓝', color: '#165dff' },
  { name: '青碧蓝', color: '#0ea5e9' },
  { name: '翡翠绿', color: '#10b981' },
  { name: '紫罗兰', color: '#6366f1' },
]

const showThemePopover = ref(false)

function goOverview() {
  router.push('/overview')
}

function handleUserCommand(cmd: string) {
  if (cmd === 'lock') {
    appStore.locked = true
  } else if (cmd === 'profile') {
    ElMessage.info('当前登录账号：admin（系统超级管理员）')
  } else if (cmd === 'logout') {
    ElMessage.success('已模拟退出登录状态（原型演示模式）')
  }
}

function handleLanguageChange(lang: 'zh-CN' | 'en-US') {
  appStore.language = lang
  ElMessage.success(lang === 'zh-CN' ? '已切换为简体中文' : 'Switched to English (Prototype)')
}

function handleSelectTheme(color: string) {
  appStore.setThemeColor(color)
  showThemePopover.value = false
  ElMessage.success('主题主色已更新')
}
</script>

<template>
  <header class="app-header">
    <!-- Left Section: Workspace Button + License Expiry -->
    <div class="header-left">
      <button
        type="button"
        class="workspace-btn"
        :class="{ 'is-active': route.path === '/overview' }"
        @click="goOverview"
      >
        <el-icon :size="14"><HomeFilled /></el-icon>
        <span>工作台</span>
      </button>
      <span class="license-text">{{ appStore.licenseInfo }}</span>
    </div>

    <!-- Right Section: Global Utilities -->
    <div class="header-right">
      <el-dropdown trigger="click" @command="handleUserCommand">
        <span class="header-action">
          <el-icon :size="15"><User /></el-icon>
          <span>admin</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">账号信息</el-dropdown-item>
            <el-dropdown-item command="lock">锁定屏幕</el-dropdown-item>
            <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <span class="header-action" @click="appStore.locked = true">
        <el-icon :size="15"><Lock /></el-icon>
        <span>锁定</span>
      </span>

      <el-popover v-model:visible="showThemePopover" placement="bottom" :width="210" trigger="click">
        <template #reference>
          <span class="header-action">
            <span class="theme-swatch" :style="{ backgroundColor: appStore.themeColor }"></span>
            <span>主题</span>
          </span>
        </template>
        <div class="theme-picker-panel">
          <div class="panel-title">选择平台主题色</div>
          <div class="swatch-list">
            <button
              v-for="item in themePresets"
              :key="item.color"
              type="button"
              class="swatch-item"
              :class="{ 'is-selected': appStore.themeColor === item.color }"
              :title="item.name"
              :style="{ backgroundColor: item.color }"
              @click="handleSelectTheme(item.color)"
            />
          </div>
        </div>
      </el-popover>

      <el-dropdown trigger="click" @command="handleLanguageChange">
        <span class="header-action">
          <span class="lang-icon">文</span>
          <span>语言</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="zh-CN">简体中文</el-dropdown-item>
            <el-dropdown-item command="en-US">English</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <span class="header-action" @click="emit('open-notifications')">
        <el-badge :value="appStore.unreadNotifications" :max="99" class="notify-badge">
          <el-icon :size="15"><Bell /></el-icon>
        </el-badge>
        <span class="notify-label">通知</span>
      </span>

      <span class="header-action" @click="emit('open-node-package')">
        <el-icon :size="15"><Download /></el-icon>
        <span>节点包</span>
      </span>

      <span class="header-action" @click="router.push('/system/users')">
        <el-icon :size="15"><Setting /></el-icon>
        <span>设置</span>
      </span>

      <span class="header-icon-only" title="原型框架帮助" @click="emit('open-help')">
        <el-icon :size="15"><QuestionFilled /></el-icon>
      </span>

      <span class="header-icon-only" title="产品手册 / 原型说明" @click="emit('open-help')">
        <el-icon :size="15"><Document /></el-icon>
      </span>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  height: var(--i2-header-height);
  background: #ffffff;
  border-bottom: 1px solid var(--i2-border-color);
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  flex: 1;
}

.workspace-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 1px solid #e0e6ef;
  border-radius: 6px;
  background: #ffffff;
  color: #465060;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: all 0.15s ease;

  &:hover,
  &.is-active {
    color: var(--i2-primary);
    border-color: var(--i2-primary-light-border);
    background-color: var(--i2-primary-light-bg);
  }
}

.license-text {
  font-size: 12.5px;
  color: #7c8798;
  user-select: text;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.header-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: #5b6574;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 0.15s;

  &:hover {
    color: var(--i2-primary);
  }
}

.header-icon-only {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #6c7686;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    color: var(--i2-primary);
  }
}

.theme-swatch {
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 2px;
}

.lang-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border: 1px solid #9aa4b2;
  border-radius: 2px;
  font-size: 10px;
  line-height: 1;
}

.notify-badge {
  display: inline-flex;
  align-items: center;

  :deep(.el-badge__content.is-fixed) {
    top: -1px;
    right: 2px;
    height: 15px;
    line-height: 15px;
    padding: 0 4px;
    font-size: 10px;
    background-color: #f53f3f;
    border: none;
  }
}

.notify-label {
  margin-left: 2px;
}

.theme-picker-panel {
  .panel-title {
    font-size: 12px;
    color: #4e5969;
    margin-bottom: 10px;
    font-weight: 500;
  }

  .swatch-list {
    display: flex;
    gap: 10px;
  }

  .swatch-item {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    border: 2px solid transparent;
    cursor: pointer;
    transition: transform 0.15s;

    &:hover {
      transform: scale(1.08);
    }

    &.is-selected {
      border-color: #1d2129;
      box-shadow: 0 0 0 2px #fff inset;
    }
  }
}
</style>
