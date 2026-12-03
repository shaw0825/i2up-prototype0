<script setup lang="ts">
defineProps<{
  total?: number
  currentPage?: number
  pageSize?: number
  pageSizes?: number[]
  hidePagination?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:currentPage', val: number): void
  (e: 'update:pageSize', val: number): void
}>()
</script>

<template>
  <div class="prototype-page-card">
    <!-- Top Action & Search Toolbar -->
    <div v-if="$slots['toolbar-left'] || $slots['toolbar-right']" class="page-toolbar">
      <div class="toolbar-left">
        <slot name="toolbar-left" />
      </div>
      <div class="toolbar-right">
        <slot name="toolbar-right" />
      </div>
    </div>

    <!-- Optional Sub-filter / Alert Slot -->
    <div v-if="$slots.subbar" class="page-subbar">
      <slot name="subbar" />
    </div>

    <!-- Main Table / Body Slot -->
    <div class="page-body">
      <slot />
    </div>

    <!-- Bottom Right Pagination -->
    <div v-if="!hidePagination" class="page-pagination">
      <el-pagination
        :current-page="currentPage ?? 1"
        :page-size="pageSize ?? 20"
        :page-sizes="pageSizes ?? [10, 20, 50, 100]"
        :total="total ?? 0"
        layout="total, sizes, prev, pager, next, jumper"
        background
        @update:current-page="(val: number) => emit('update:currentPage', val)"
        @update:page-size="(val: number) => emit('update:pageSize', val)"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.prototype-page-card {
  background: var(--i2-bg-card);
  border-radius: 6px;
  border: 1px solid #edf0f5;
  box-shadow: 0 1px 4px rgba(18, 38, 63, 0.03);
  padding: 16px 18px 18px;
  display: flex;
  flex-direction: column;
}

.page-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 14px;
}

.toolbar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.page-subbar {
  margin-bottom: 12px;
}

.page-body {
  width: 100%;
}

.page-pagination {
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination.is-background .el-pager li.is-active) {
    background-color: #ebf3ff;
    color: var(--i2-primary);
    font-weight: 600;
  }

  :deep(.el-pagination.is-background .el-pager li),
  :deep(.el-pagination.is-background .btn-prev),
  :deep(.el-pagination.is-background .btn-next) {
    background-color: transparent;
    border: none;
  }
}
</style>
