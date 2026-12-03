<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MENU_TREE } from '@/config/menu'
import { useAppStore } from '@/stores/app'
import BrandLogo from '@/components/BrandLogo.vue'
import {
  Fold,
  Expand,
  HomeFilled,
  DataAnalysis,
  ChatDotSquare,
  Setting,
  Coin,
  DocumentCopy,
  Monitor,
  Cloudy,
  FolderOpened,
  Lock,
  Tools,
  ArrowDown,
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const iconMap: Record<string, unknown> = {
  HomeFilled,
  DataAnalysis,
  ChatDotSquare,
  Setting,
  Coin,
  DocumentCopy,
  Monitor,
  Cloudy,
  FolderOpened,
  Lock,
  Tools,
}

const activeMenu = computed(() => route.path)
const defaultOpeneds = ['/resource', '/resource/dr-backup']

const productOptions = ['容灾备份', '云灾备控制台', '数据迁移专项']

function handleSelect(path: string) {
  if (path && path !== route.path) {
    router.push(path)
  }
}

function handleSwitchProduct(name: string) {
  appStore.productModule = name
  appStore.addSyncLog(`POST /api/v1/workspace/switch?module=${name}`, '产品视图切换')
}
</script>

<template>
  <aside class="app-sidebar" :class="{ 'is-collapsed': appStore.sidebarCollapsed }">
    <!-- Top Brand + Collapse Trigger -->
    <div class="sidebar-top">
      <BrandLogo :collapsed="appStore.sidebarCollapsed" class="logo-link" @click="router.push('/overview')" />
      <el-button
        text
        class="collapse-btn"
        :title="appStore.sidebarCollapsed ? '展开菜单' : '收起菜单'"
        @click="appStore.sidebarCollapsed = !appStore.sidebarCollapsed"
      >
        <el-icon :size="15">
          <Expand v-if="appStore.sidebarCollapsed" />
          <Fold v-else />
        </el-icon>
      </el-button>
    </div>

    <!-- Navigation Tree -->
    <div class="sidebar-scroll">
      <el-menu
        :default-active="activeMenu"
        :default-openeds="defaultOpeneds"
        :collapse="appStore.sidebarCollapsed"
        :collapse-transition="false"
        class="i2-side-menu"
        @select="handleSelect"
      >
        <template v-for="item in MENU_TREE" :key="item.id">
          <!-- Leaf top-level item -->
          <el-menu-item v-if="!item.children?.length" :index="item.path">
            <el-icon v-if="item.icon && iconMap[item.icon]">
              <component :is="iconMap[item.icon]" />
            </el-icon>
            <template #title>{{ item.title }}</template>
          </el-menu-item>

          <!-- Sub-menu level 1 -->
          <el-sub-menu v-else :index="item.path">
            <template #title>
              <el-icon v-if="item.icon && iconMap[item.icon]">
                <component :is="iconMap[item.icon]" />
              </el-icon>
              <span>{{ item.title }}</span>
            </template>

            <template v-for="child in item.children" :key="child.id">
              <!-- Level 2 leaf -->
              <el-menu-item v-if="!child.children?.length" :index="child.path" class="level2-item">
                <template #title>{{ child.title }}</template>
              </el-menu-item>

              <!-- Level 2 sub-menu (e.g. 容灾备份资源) -->
              <el-sub-menu v-else :index="child.path" class="level2-sub">
                <template #title>
                  <span>{{ child.title }}</span>
                </template>
                <el-menu-item
                  v-for="grand in child.children"
                  :key="grand.id"
                  :index="grand.path"
                  class="level3-item"
                >
                  <template #title>{{ grand.title }}</template>
                </el-menu-item>
              </el-sub-menu>
            </template>
          </el-sub-menu>
        </template>
      </el-menu>
    </div>

    <!-- Bottom Product Switcher (容灾备份) -->
    <div class="sidebar-bottom">
      <el-dropdown trigger="click" placement="top-start" @command="handleSwitchProduct">
        <div class="product-switcher" :class="{ 'is-collapsed': appStore.sidebarCollapsed }">
          <span class="product-icon">
            <svg viewBox="0 0 18 18" fill="none">
              <rect x="2" y="2" width="14" height="14" rx="2.5" fill="currentColor" fill-opacity="0.16" />
              <rect x="5" y="5" width="8" height="3" rx="0.8" fill="currentColor" />
              <rect x="5" y="10" width="8" height="3" rx="0.8" fill="currentColor" />
            </svg>
          </span>
          <span v-if="!appStore.sidebarCollapsed" class="product-name">{{ appStore.productModule }}</span>
          <el-icon v-if="!appStore.sidebarCollapsed" class="product-arrow"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="opt in productOptions"
              :key="opt"
              :command="opt"
              :class="{ 'is-selected': appStore.productModule === opt }"
            >
              {{ opt }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </aside>
</template>

<style scoped lang="scss">
.app-sidebar {
  width: var(--i2-sidebar-width);
  height: 100%;
  background: var(--i2-bg-sidebar);
  border-right: 1px solid var(--i2-border-color);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  transition: width 0.2s ease;

  &.is-collapsed {
    width: var(--i2-sidebar-collapsed-width);

    .sidebar-top {
      padding: 0 8px;
      justify-content: center;
    }

    .collapse-btn {
      position: absolute;
      right: 2px;
      top: 12px;
      opacity: 0.7;
    }
  }
}

.sidebar-top {
  position: relative;
  height: var(--i2-header-height);
  padding: 0 10px 0 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f2f4f8;
  flex-shrink: 0;

  .logo-link {
    cursor: pointer;
  }

  .collapse-btn {
    padding: 4px;
    color: #5b6574;
    &:hover {
      color: var(--i2-primary);
    }
  }
}

.sidebar-scroll {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 6px 8px 12px;
}

.i2-side-menu {
  border-right: none;
  --el-menu-item-height: 36px;
  --el-menu-sub-item-height: 34px;
  --el-menu-base-level-padding: 10px;
  --el-menu-level-padding: 16px;
  --el-menu-text-color: #465060;
  --el-menu-hover-bg-color: #f4f7fc;
  --el-menu-active-color: #ffffff;

  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    border-radius: 18px;
    margin: 2px 0;
    font-size: 13px;
    color: #465060;
    height: 34px;
    line-height: 34px;

    .el-icon {
      font-size: 15px;
      color: #6b7685;
      margin-right: 8px;
    }
  }

  :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
    color: #2c3545;
    font-weight: 500;
  }

  :deep(.el-menu-item.is-active) {
    background-color: var(--i2-primary) !important;
    color: #ffffff !important;
    font-weight: 500;
    box-shadow: 0 3px 10px rgba(24, 130, 255, 0.25);

    .el-icon {
      color: #ffffff !important;
    }
  }

  :deep(.level2-sub > .el-sub-menu__title) {
    padding-left: 30px !important;
    font-size: 13px;
  }

  :deep(.level2-item) {
    padding-left: 36px !important;
    font-size: 12.5px;
  }

  :deep(.level3-item) {
    padding-left: 44px !important;
    font-size: 12.5px;
  }
}

.sidebar-bottom {
  height: 44px;
  padding: 0 14px;
  border-top: 1px solid #eef1f6;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  background: #ffffff;
}

.product-switcher {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: var(--i2-primary);
  font-size: 14px;
  font-weight: 500;
  padding: 4px 6px;
  border-radius: 6px;
  transition: background-color 0.15s;

  &:hover {
    background-color: #f0f6ff;
  }

  &.is-collapsed {
    padding: 4px;
  }

  .product-icon {
    display: inline-flex;
    width: 18px;
    height: 18px;
    color: var(--i2-primary);
    svg {
      width: 18px;
      height: 18px;
    }
  }

  .product-arrow {
    font-size: 12px;
    color: #86909c;
  }
}
</style>
