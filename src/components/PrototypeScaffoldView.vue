<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { PrototypeMeta } from '@/types/menu'
import PrototypePageShell from './PrototypePageShell.vue'
import { Search, RefreshRight, Filter, Plus, EditPen, Delete } from '@element-plus/icons-vue'

const props = defineProps<{
  title: string
  path: string
  meta?: PrototypeMeta
}>()

const keyword = ref('')
const activeTab = ref<'wireframe' | 'spec'>('wireframe')
const extraNotes = ref('')

const columns = computed(() => props.meta?.suggestedColumns ?? ['名称', '类型', '状态', '更新时间', '所有者'])
const actions = computed(() => props.meta?.suggestedActions ?? ['新建', '刷新', '删除'])

const mockRows = ref<Record<string, string>[]>([])

watch(
  () => props.path,
  () => {
    keyword.value = ''
    mockRows.value = Array.from({ length: 3 }, (_, idx) => {
      const row: Record<string, string> = { id: `mock-${idx + 1}` }
      columns.value.forEach((col, cIdx) => {
        if (col.includes('状态')) {
          row[col] = '正常 / 在线'
        } else if (col.includes('时间')) {
          row[col] = '2026-12-03 21:30:00'
        } else if (col.includes('所有者') || col.includes('负责人') || col.includes('操作员')) {
          row[col] = 'admin'
        } else if (cIdx === 0) {
          row[col] = `${props.title}-示例-${idx + 1}`
        } else {
          row[col] = `原型字段_${idx + 1}`
        }
      })
      return row
    })
  },
  { immediate: true },
)

const filteredRows = computed(() => {
  if (!keyword.value.trim()) return mockRows.value
  const q = keyword.value.trim().toLowerCase()
  return mockRows.value.filter((row) => Object.values(row).some((val) => String(val).toLowerCase().includes(q)))
})

function handleActionClick(actionName: string) {
  if (actionName.includes('新建') || actionName.includes('添加') || actionName.includes('注册')) {
    const row: Record<string, string> = { id: `mock-${Date.now()}` }
    columns.value.forEach((col, cIdx) => {
      if (col.includes('状态')) row[col] = '正常 / 在线'
      else if (col.includes('时间')) row[col] = new Date().toLocaleString('zh-CN', { hour12: false })
      else if (cIdx === 0) row[col] = `${props.title}-新增-${mockRows.value.length + 1}`
      else row[col] = '新建原型项'
    })
    mockRows.value.unshift(row)
    ElMessage.success(`已模拟触发「${actionName}」，并插入 1 条示例数据`)
    return
  }
  ElMessage.info(`原型动作触发：${actionName}（路由：${props.path}）`)
}

const statusLabelMap: Record<string, { text: string; type: 'success' | 'warning' | 'info' }> = {
  implemented: { text: '高保真已实现', type: 'success' },
  draft: { text: '原型设计中', type: 'warning' },
  planned: { text: '待细化脚手架', type: 'info' },
}
</script>

<template>
  <div class="scaffold-wrapper">
    <!-- Prototype Banner -->
    <div class="prototype-banner">
      <div class="banner-left">
        <span class="banner-title">{{ title }}</span>
        <el-tag :type="statusLabelMap[meta?.status ?? 'planned'].type" size="small" effect="light">
          {{ statusLabelMap[meta?.status ?? 'planned'].text }}
        </el-tag>
        <span class="banner-desc">{{ meta?.description || '该模块已挂载标准原型骨架，可直接基于 PrototypePageShell 扩展高保真交互。' }}</span>
      </div>
      <div class="banner-right">
        <el-radio-group v-model="activeTab" size="small">
          <el-radio-button value="wireframe">交互骨架预览</el-radio-button>
          <el-radio-button value="spec">需求字段清单</el-radio-button>
        </el-radio-group>
      </div>
    </div>

    <!-- Wireframe View using exact PrototypePageShell -->
    <PrototypePageShell
      v-if="activeTab === 'wireframe'"
      :total="filteredRows.length"
      :current-page="1"
      :page-size="20"
    >
      <template #toolbar-left>
        <el-button
          v-for="(act, idx) in actions"
          :key="act"
          :type="act.includes('删除') ? 'warning' : 'primary'"
          size="small"
          :icon="idx === 0 ? Plus : undefined"
          @click="handleActionClick(act)"
        >
          {{ act }}
        </el-button>
      </template>

      <template #toolbar-right>
        <el-input
          v-model="keyword"
          placeholder="请输入关键字"
          size="small"
          clearable
          style="width: 210px"
        />
        <el-button size="small" :icon="Search" title="搜索" />
        <el-button size="small" :icon="RefreshRight" title="重置" @click="keyword = ''" />
        <el-button size="small" :icon="Filter" title="高级筛选" />
      </template>

      <el-table :data="filteredRows" class="i2-table" border-bottom>
        <el-table-column type="selection" width="44" align="center" />
        <el-table-column
          v-for="col in columns"
          :key="col"
          :prop="col"
          :label="col"
          min-width="130"
          show-overflow-tooltip
        >
          <template #default="{ row }">
            <span v-if="col.includes('状态')" class="status-inline">
              <span class="status-dot"></span>
              {{ row[col] }}
            </span>
            <span v-else>{{ row[col] }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" :icon="EditPen" @click="ElMessage.info(`编辑：${Object.values(row)[1]}`)">
              修改
            </el-button>
            <el-button link type="warning" size="small" :icon="Delete" @click="ElMessage.warning(`删除确认：${Object.values(row)[1]}`)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </PrototypePageShell>

    <!-- Requirement Spec View -->
    <div v-else class="spec-card">
      <el-descriptions title="模块原型规格说明书（Draft）" :column="2" border size="small">
        <el-descriptions-item label="模块名称">{{ title }}</el-descriptions-item>
        <el-descriptions-item label="路由路径">{{ path }}</el-descriptions-item>
        <el-descriptions-item label="建议页面形态">{{ meta?.pattern ?? 'crud-table' }}</el-descriptions-item>
        <el-descriptions-item label="原型状态">{{ statusLabelMap[meta?.status ?? 'planned'].text }}</el-descriptions-item>
        <el-descriptions-item label="业务需求描述" :span="2">
          {{ meta?.description }}
        </el-descriptions-item>
        <el-descriptions-item label="建议表格列字段" :span="2">
          <el-tag v-for="col in columns" :key="col" size="small" style="margin: 2px 6px 2px 0">
            {{ col }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="建议交互操作" :span="2">
          <el-tag v-for="act in actions" :key="act" type="info" size="small" style="margin: 2px 6px 2px 0">
            {{ act }}
          </el-tag>
        </el-descriptions-item>
      </el-descriptions>

      <div class="spec-notes">
        <div class="notes-label">产品需求补充批注（本地临时记录）：</div>
        <el-input
          v-model="extraNotes"
          type="textarea"
          :rows="4"
          placeholder="可在此处临时记录评审意见、字段约束、异常边界等需求说明..."
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.scaffold-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.prototype-banner {
  background: #ffffff;
  border: 1px dashed #c8daf5;
  border-radius: 6px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.banner-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;

  .banner-title {
    font-size: 14px;
    font-weight: 600;
    color: #1d2129;
  }

  .banner-desc {
    font-size: 12.5px;
    color: #6b7685;
  }
}

.status-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--i2-online);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: var(--i2-online);
  box-shadow: 0 0 0 2px rgba(68, 184, 248, 0.22);
}

.spec-card {
  background: #ffffff;
  border-radius: 6px;
  border: 1px solid #edf0f5;
  padding: 18px;
}

.spec-notes {
  margin-top: 16px;

  .notes-label {
    font-size: 12.5px;
    font-weight: 500;
    color: #4e5969;
    margin-bottom: 8px;
  }
}
</style>
