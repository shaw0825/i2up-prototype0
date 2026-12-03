<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown, Search, Refresh, Filter, Setting } from '@element-plus/icons-vue'
import { INITIAL_NODES } from '@/mock/nodes'
import type { NodeItem } from '@/types/node'
import { useAppStore } from '@/stores/app'
import PrototypePageShell from '@/components/PrototypePageShell.vue'
import NodeRoleIcons from '@/components/NodeRoleIcons.vue'
import NodeFormDialog from './components/NodeFormDialog.vue'
import NodeDetailDrawer from './components/NodeDetailDrawer.vue'

const appStore = useAppStore()
const nodes = ref<NodeItem[]>(INITIAL_NODES.map((n) => ({ ...n, roles: [...n.roles] })))
const selectedRows = ref<NodeItem[]>([])

const searchField = ref<'name' | 'hostname' | 'address' | 'os'>('name')
const keyword = ref('')
const showFilterBar = ref(false)
const statusFilter = ref<'' | NodeItem['status']>('')
const groupFilter = ref('')

const currentPage = ref(1)
const pageSize = ref(20)

const formVisible = ref(false)
const formMode = ref<'create' | 'edit'>('create')
const editingNode = ref<NodeItem | null>(null)

const detailVisible = ref(false)
const detailNode = ref<NodeItem | null>(null)

const visibleColumns = reactive({
  roles: true,
  status: true,
  hostname: true,
  address: true,
  os: true,
  softwareVersion: true,
  kernelVersion: true,
  businessGroup: true,
  owner: true,
})

const filteredNodes = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return nodes.value.filter((item) => {
    if (statusFilter.value && item.status !== statusFilter.value) return false
    if (groupFilter.value && item.businessGroup !== groupFilter.value) return false
    if (!q) return true
    return String(item[searchField.value]).toLowerCase().includes(q)
  })
})

const pagedNodes = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredNodes.value.slice(start, start + pageSize.value)
})

const statusLabelMap: Record<NodeItem['status'], string> = {
  online: '在线',
  warning: '告警',
  offline: '离线',
}

function handleSelectionChange(rows: NodeItem[]) {
  selectedRows.value = rows
}

function openCreate() {
  formMode.value = 'create'
  editingNode.value = null
  formVisible.value = true
}

function openEdit(row: NodeItem) {
  formMode.value = 'edit'
  editingNode.value = row
  formVisible.value = true
}

function openDetail(row: NodeItem) {
  detailNode.value = row
  detailVisible.value = true
}

function handleFormSubmit(payload: Omit<NodeItem, 'id'> & { id?: string }) {
  if (formMode.value === 'create') {
    const newNode: NodeItem = {
      ...payload,
      id: `node-${Date.now()}`,
    }
    nodes.value.unshift(newNode)
    appStore.addSyncLog(`POST /api/v1/nodes (${newNode.name})`, '节点管理')
    ElMessage.success(`已新建节点：${newNode.name}`)
  } else if (payload.id) {
    const idx = nodes.value.findIndex((n) => n.id === payload.id)
    if (idx !== -1) {
      nodes.value[idx] = { ...nodes.value[idx], ...payload, id: payload.id }
      appStore.addSyncLog(`PUT /api/v1/nodes/${payload.id}`, '节点管理')
      ElMessage.success(`已更新节点：${payload.name}`)
    }
  }
}

function handleDeleteSingle(row: NodeItem) {
  ElMessageBox.confirm(`确认删除节点「${row.name}」吗？该操作仅作用于当前原型演示数据。`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      nodes.value = nodes.value.filter((n) => n.id !== row.id)
      appStore.addSyncLog(`DELETE /api/v1/nodes/${row.id}`, '节点管理')
      ElMessage.success(`已删除节点：${row.name}`)
    })
    .catch(() => {})
}

function handleBatchDelete() {
  if (!selectedRows.value.length) {
    ElMessage.warning('请先勾选需要删除的节点')
    return
  }
  const names = selectedRows.value.map((r) => r.name).join('、')
  ElMessageBox.confirm(`确认批量删除选中的 ${selectedRows.value.length} 个节点（${names}）？`, '批量删除确认', {
    type: 'warning',
    confirmButtonText: '确认删除',
    cancelButtonText: '取消',
  })
    .then(() => {
      const ids = new Set(selectedRows.value.map((r) => r.id))
      nodes.value = nodes.value.filter((n) => !ids.has(n.id))
      selectedRows.value = []
      appStore.addAsyncTask('批量删除节点', names)
      ElMessage.success('批量删除完成')
    })
    .catch(() => {})
}

function handleRefreshAll() {
  appStore.addAsyncTask('刷新节点心跳与版本信息', `共 ${nodes.value.length} 个节点`)
  appStore.addSyncLog('GET /api/v1/nodes?refresh=true', '节点管理', 34)
  ElMessage.success('节点状态已刷新')
}

function handleRefreshRow(row: NodeItem) {
  row.lastHeartbeat = new Date().toLocaleString('zh-CN', { hour12: false })
  appStore.addSyncLog(`POST /api/v1/nodes/${row.id}/heartbeat`, row.hostname, 19)
  ElMessage.success(`节点 ${row.name} 状态已刷新`)
}

function handleResetSearch() {
  keyword.value = ''
  statusFilter.value = ''
  groupFilter.value = ''
  currentPage.value = 1
}

function handleBatchMore(cmd: string) {
  if (cmd === 'export') {
    ElMessage.success(`已导出当前 ${filteredNodes.value.length} 条节点清单（CSV 原型示例）`)
  } else if (cmd === 'upgrade') {
    appStore.addAsyncTask('批量升级节点客户端至 9.1.7.0-16984', '选中节点')
    ElMessage.success('已下发批量升级异步任务，可在底部「异步调用」查看进度')
  } else if (cmd === 'group') {
    ElMessage.info('请在节点操作或表单中调整所属业务组')
  }
}

function handleRowMore(cmd: string, row: NodeItem) {
  if (cmd === 'detail') {
    openDetail(row)
  } else if (cmd === 'check') {
    appStore.addAsyncTask('节点连通性与端口体检', `${row.name} (${row.address})`)
    ElMessage.success(`节点 ${row.name} 体检完成：26800/26801 端口通信正常`)
  } else if (cmd === 'upgrade') {
    row.softwareVersion = '9.1.7.0-16984'
    ElMessage.success(`已升级节点 ${row.name} 至 9.1.7.0-16984`)
  }
}
</script>

<template>
  <PrototypePageShell
    :total="filteredNodes.length"
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
  >
    <!-- Toolbar Left -->
    <template #toolbar-left>
      <el-button type="primary" size="small" class="tb-btn" @click="openCreate">新建</el-button>
      <el-button type="primary" size="small" class="tb-btn" @click="handleRefreshAll">刷新</el-button>
      <el-button type="warning" size="small" class="tb-btn" @click="handleBatchDelete">删除</el-button>
      <el-dropdown trigger="click" @command="handleBatchMore">
        <el-button type="primary" size="small" class="tb-btn">
          更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="upgrade">批量升级客户端</el-dropdown-item>
            <el-dropdown-item command="group">批量修改业务组</el-dropdown-item>
            <el-dropdown-item command="export">导出节点列表</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </template>

    <!-- Toolbar Right -->
    <template #toolbar-right>
      <div class="search-combo">
        <el-select v-model="searchField" size="small" class="field-select">
          <el-option label="名称" value="name" />
          <el-option label="主机名" value="hostname" />
          <el-option label="节点地址" value="address" />
          <el-option label="操作系统" value="os" />
        </el-select>
        <el-input
          v-model="keyword"
          size="small"
          placeholder="请输入关键字"
          clearable
          class="keyword-input"
          @keyup.enter="currentPage = 1"
        />
      </div>
      <el-button size="small" class="icon-sq-btn" :icon="Search" title="搜索" @click="currentPage = 1" />
      <el-button size="small" class="icon-sq-btn" :icon="Refresh" title="重置并刷新" @click="handleResetSearch" />
      <el-button
        size="small"
        class="icon-sq-btn"
        :type="showFilterBar ? 'primary' : undefined"
        :plain="showFilterBar"
        :icon="Filter"
        title="展开高级筛选"
        @click="showFilterBar = !showFilterBar"
      />
    </template>

    <!-- Optional Quick Filter Bar -->
    <template v-if="showFilterBar" #subbar>
      <div class="quick-filter-bar">
        <span class="filter-label">状态筛选：</span>
        <el-select v-model="statusFilter" size="small" clearable placeholder="全部状态" style="width: 130px">
          <el-option label="在线" value="online" />
          <el-option label="告警" value="warning" />
          <el-option label="离线" value="offline" />
        </el-select>
        <span class="filter-label" style="margin-left: 12px">业务组：</span>
        <el-select v-model="groupFilter" size="small" clearable placeholder="全部业务组" style="width: 150px">
          <el-option label="未分组" value="未分组" />
          <el-option label="核心交易库" value="核心交易库" />
          <el-option label="容灾存储池" value="容灾存储池" />
        </el-select>
        <el-button link type="primary" size="small" style="margin-left: 8px" @click="handleResetSearch">
          清空筛选
        </el-button>
      </div>
    </template>

    <!-- Main Data Table -->
    <el-table
      :data="pagedNodes"
      class="i2-table node-table"
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="42" align="center" />

      <el-table-column prop="name" label="名称" sortable min-width="115" show-overflow-tooltip>
        <template #default="{ row }">
          <span class="node-name-link" @click="openDetail(row)">{{ row.name }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="visibleColumns.roles" label="节点角色" width="96">
        <template #default="{ row }">
          <NodeRoleIcons :roles="row.roles" />
        </template>
      </el-table-column>

      <el-table-column v-if="visibleColumns.status" prop="status" label="状态" width="84">
        <template #default="{ row }">
          <span class="status-cell" :class="`is-${row.status}`">
            <span class="status-dot"></span>
            <span>{{ statusLabelMap[row.status as NodeItem['status']] }}</span>
          </span>
        </template>
      </el-table-column>

      <el-table-column v-if="visibleColumns.hostname" prop="hostname" label="主机名" min-width="88" show-overflow-tooltip />

      <el-table-column v-if="visibleColumns.address" label="节点地址" min-width="165">
        <template #default="{ row }">
          <span class="address-pill">{{ row.addressType }}:{{ row.address }}</span>
        </template>
      </el-table-column>

      <el-table-column v-if="visibleColumns.os" prop="os" label="操作系统" min-width="145" show-overflow-tooltip />

      <el-table-column v-if="visibleColumns.softwareVersion" prop="softwareVersion" label="软件版本" width="112" />

      <el-table-column
        v-if="visibleColumns.kernelVersion"
        prop="kernelVersion"
        label="内核版本"
        min-width="130"
        show-overflow-tooltip
      />

      <el-table-column v-if="visibleColumns.businessGroup" prop="businessGroup" label="业务组" width="76" />

      <el-table-column v-if="visibleColumns.owner" prop="owner" label="所有者" sortable width="96" />

      <el-table-column width="178" fixed="right">
        <template #header>
          <div class="op-header">
            <span>操作</span>
            <el-popover placement="bottom-end" :width="180" trigger="click">
              <template #reference>
                <el-icon class="col-setting-icon" title="列显示设置"><Setting /></el-icon>
              </template>
              <div class="col-setting-list">
                <div class="col-setting-title">自定义显示列</div>
                <el-checkbox v-model="visibleColumns.roles">节点角色</el-checkbox>
                <el-checkbox v-model="visibleColumns.status">状态</el-checkbox>
                <el-checkbox v-model="visibleColumns.hostname">主机名</el-checkbox>
                <el-checkbox v-model="visibleColumns.address">节点地址</el-checkbox>
                <el-checkbox v-model="visibleColumns.os">操作系统</el-checkbox>
                <el-checkbox v-model="visibleColumns.softwareVersion">软件版本</el-checkbox>
                <el-checkbox v-model="visibleColumns.kernelVersion">内核版本</el-checkbox>
                <el-checkbox v-model="visibleColumns.businessGroup">业务组</el-checkbox>
                <el-checkbox v-model="visibleColumns.owner">所有者</el-checkbox>
              </div>
            </el-popover>
          </div>
        </template>

        <template #default="{ row }">
          <div class="row-actions">
            <el-button link type="primary" size="small" @click="openEdit(row)">修改</el-button>
            <el-button link type="warning" size="small" @click="handleDeleteSingle(row)">删除</el-button>
            <el-button link type="primary" size="small" @click="handleRefreshRow(row)">刷新</el-button>
            <el-dropdown trigger="click" @command="(cmd: string) => handleRowMore(cmd, row)">
              <span class="more-link">
                更多<el-icon :size="11"><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="detail">查看详情</el-dropdown-item>
                  <el-dropdown-item command="check">节点体检</el-dropdown-item>
                  <el-dropdown-item command="upgrade">升级版本</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- Create / Edit Dialog -->
    <NodeFormDialog
      v-model:visible="formVisible"
      :mode="formMode"
      :initial-data="editingNode"
      @submit="handleFormSubmit"
    />

    <!-- Detail Drawer -->
    <NodeDetailDrawer v-model:visible="detailVisible" :node="detailNode" />
  </PrototypePageShell>
</template>

<style scoped lang="scss">
.tb-btn {
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 12.5px;
}

.search-combo {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  .field-select {
    width: 78px;
  }

  .keyword-input {
    width: 170px;
  }
}

.icon-sq-btn {
  width: 28px;
  padding: 0;
  margin-left: 0 !important;
  color: #606266;
}

.quick-filter-bar {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  background: #f8fafd;
  border: 1px solid #e9eef5;
  border-radius: 4px;

  .filter-label {
    font-size: 12px;
    color: #4e5969;
  }
}

.node-name-link {
  color: #303133;
  cursor: pointer;

  &:hover {
    color: var(--i2-primary);
    text-decoration: underline;
  }
}

.status-cell {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
  }

  &.is-online {
    color: var(--i2-online);
    .status-dot {
      background-color: var(--i2-online);
      box-shadow: 0 0 0 2px rgba(68, 184, 248, 0.25);
    }
  }

  &.is-warning {
    color: var(--i2-warning);
    .status-dot {
      background-color: var(--i2-warning);
      box-shadow: 0 0 0 2px rgba(223, 168, 66, 0.25);
    }
  }

  &.is-offline {
    color: #909399;
    .status-dot {
      background-color: #c0c4cc;
    }
  }
}

.address-pill {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--i2-primary);
  background-color: var(--i2-primary-light-bg);
  border: 1px solid var(--i2-primary-light-border);
  white-space: nowrap;
}

.op-header {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.col-setting-icon {
  cursor: pointer;
  color: #86909c;
  font-size: 13px;

  &:hover {
    color: var(--i2-primary);
  }
}

.col-setting-list {
  display: flex;
  flex-direction: column;
  gap: 4px;

  .col-setting-title {
    font-size: 12px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 4px;
  }
}

.row-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;

  :deep(.el-button) {
    white-space: nowrap;
  }

  :deep(.el-button + .el-button) {
    margin-left: 0;
  }
}

.more-link {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  color: var(--i2-primary);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    opacity: 0.85;
  }
}
</style>
