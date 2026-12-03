<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findBreadcrumbChain } from '@/config/menu'

const route = useRoute()

interface Crumb {
  title: string
  path?: string
}

const crumbs = computed<Crumb[]>(() => {
  const chain = findBreadcrumbChain(route.path)
  const list: Crumb[] = [{ title: '总览', path: '/overview' }]

  if (route.path === '/overview') {
    return list
  }

  // Match screenshot breadcrumb: 总览 / 资源管理 / 节点管理
  // Skip intermediate sub-group like 容灾备份资源 when showing top->leaf or keep meaningful path
  for (const item of chain) {
    if (item.id === 'resource-dr-backup') continue
    list.push({
      title: item.title,
      path: item.children?.length ? undefined : item.path,
    })
  }
  return list
})
</script>

<template>
  <div class="app-breadcrumb">
    <el-breadcrumb separator="/">
      <el-breadcrumb-item
        v-for="(item, index) in crumbs"
        :key="item.title"
        :to="item.path && index < crumbs.length - 1 ? item.path : undefined"
      >
        <span :class="{ 'is-current': index === crumbs.length - 1 }">{{ item.title }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>

<style scoped lang="scss">
.app-breadcrumb {
  padding: 12px 20px 10px;
  flex-shrink: 0;

  :deep(.el-breadcrumb__inner) {
    color: #4e5969;
    font-weight: 400;
  }

  :deep(.el-breadcrumb__separator) {
    color: #9aa4b2;
    margin: 0 7px;
  }

  .is-current {
    color: var(--i2-primary);
    font-weight: 500;
  }
}
</style>
