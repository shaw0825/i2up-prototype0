<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useAppStore } from '@/stores/app'
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'
import AppBreadcrumb from './components/AppBreadcrumb.vue'
import AppStatusBar from './components/AppStatusBar.vue'

const appStore = useAppStore()

const showAsyncDrawer = ref(false)
const showSyncDrawer = ref(false)
const showNotifyDrawer = ref(false)
const showNodePkgDialog = ref(false)
const showHelpDialog = ref(false)
const unlockPassword = ref('')

const notifications = ref([
  { id: 1, level: 'warning', title: '节点 oracle6684 软件版本较低 (9.1.7.0-16880)', time: '10分钟前', unread: true },
  { id: 2, level: 'info', title: '172.20.71.132 增量快照校验完成', time: '32分钟前', unread: true },
  { id: 3, level: 'info', title: 'masterserver90 定时元数据备份成功', time: '2小时前', unread: false },
])

const nodePackages = [
  { os: 'Linux x86_64 (CentOS / RHEL / Kylin / UOS)', file: 'i2node-9.1.7.0-16984-el7.x86_64.rpm', size: '148 MB' },
  { os: 'Linux ARM64 (鲲鹏 / 飞腾)', file: 'i2node-9.1.7.0-16984-aarch64.rpm', size: '142 MB' },
  { os: 'Windows Server 2016 / 2019 / 2022', file: 'i2node-9.1.7.0-16984-win64.exe', size: '116 MB' },
]

function handleUnlock() {
  appStore.locked = false
  unlockPassword.value = ''
  ElMessage.success('已解锁控制台')
}

function markAllRead() {
  appStore.unreadNotifications = 0
  notifications.value.forEach((n) => (n.unread = false))
  ElMessage.success('已清空未读消息数')
}

function downloadPkg(file: string) {
  appStore.addSyncLog(`GET /packages/${file}`, '节点安装包下载', 15)
  ElMessage.success(`已触发模拟下载：${file}`)
}
</script>

<template>
  <div class="main-layout">
    <AppSidebar />

    <div class="layout-main">
      <AppHeader
        @open-notifications="showNotifyDrawer = true"
        @open-node-package="showNodePkgDialog = true"
        @open-help="showHelpDialog = true"
      />

      <main class="layout-workspace">
        <AppBreadcrumb />
        <div class="layout-content">
          <router-view />
        </div>
      </main>

      <AppStatusBar
        @open-async="showAsyncDrawer = true"
        @open-sync-logs="showSyncDrawer = true"
      />
    </div>

    <!-- 异步调用抽屉 -->
    <el-drawer v-model="showAsyncDrawer" title="异步调用任务列表" size="460px">
      <div v-for="task in appStore.asyncTasks" :key="task.id" class="drawer-task-card">
        <div class="task-head">
          <span class="task-title">{{ task.title }}</span>
          <el-tag :type="task.status === 'success' ? 'success' : 'primary'" size="small">
            {{ task.status === 'success' ? '已完成' : '执行中' }}
          </el-tag>
        </div>
        <div class="task-meta">目标对象：{{ task.target }}</div>
        <div class="task-meta">开始时间：{{ task.startTime }}</div>
        <el-progress :percentage="task.progress" :status="task.status === 'success' ? 'success' : undefined" />
      </div>
    </el-drawer>

    <!-- 同步调用日志抽屉 -->
    <el-drawer v-model="showSyncDrawer" title="同步调用日志" size="560px">
      <el-table :data="appStore.syncLogs" size="small" border>
        <el-table-column prop="timestamp" label="时间" width="155" />
        <el-table-column prop="target" label="模块" width="110" />
        <el-table-column prop="api" label="接口调用" min-width="180" show-overflow-tooltip />
        <el-table-column prop="durationMs" label="耗时" width="70">
          <template #default="{ row }">{{ row.durationMs }}ms</template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-drawer>

    <!-- 通知抽屉 -->
    <el-drawer v-model="showNotifyDrawer" title="平台消息通知" size="420px">
      <template #header>
        <div class="notify-drawer-header">
          <span>平台消息通知（未读 {{ appStore.unreadNotifications }}）</span>
          <el-button link type="primary" @click="markAllRead">全部标为已读</el-button>
        </div>
      </template>
      <div v-for="item in notifications" :key="item.id" class="notify-item" :class="{ 'is-unread': item.unread }">
        <div class="notify-title">{{ item.title }}</div>
        <div class="notify-time">{{ item.time }}</div>
      </div>
    </el-drawer>

    <!-- 节点安装包下载弹窗 -->
    <el-dialog v-model="showNodePkgDialog" title="节点客户端安装包下载" width="620px">
      <el-table :data="nodePackages" size="small" border>
        <el-table-column prop="os" label="适用平台" min-width="210" />
        <el-table-column prop="file" label="安装包文件名" min-width="230" />
        <el-table-column prop="size" label="大小" width="80" />
        <el-table-column label="操作" width="80" align="center">
          <template #default="{ row }">
            <el-button link type="primary" @click="downloadPkg(row.file)">下载</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <!-- 原型框架使用说明弹窗 -->
    <el-dialog v-model="showHelpDialog" title="容灾备份产品原型框架说明" width="540px">
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item label="技术栈">Vue 3 + TypeScript + Vite + Element Plus + Pinia</el-descriptions-item>
        <el-descriptions-item label="菜单与路由配置">src/config/menu.ts（支持 1~3 级菜单与原型元信息）</el-descriptions-item>
        <el-descriptions-item label="标准页面模板">src/components/PrototypePageShell.vue</el-descriptions-item>
        <el-descriptions-item label="已实现示例页">资源管理 &gt; 容灾备份资源 &gt; 节点管理、总览工作台</el-descriptions-item>
        <el-descriptions-item label="快速扩展方式">
          在 menu.ts 中为目标模块添加 componentKey 并在 router/index.ts 注册页面组件，未实现的菜单会自动加载「原型规划占位脚手架」展示字段与动作建议。
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>

    <!-- 锁屏遮罩 -->
    <el-dialog
      v-model="appStore.locked"
      title="控制台已锁定"
      width="360px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :show-close="false"
      align-center
    >
      <p style="margin: 0 0 12px; color: #4e5969">当前操作员：admin，请输入任意密码解锁原型界面</p>
      <el-input
        v-model="unlockPassword"
        type="password"
        placeholder="输入解锁密码（直接回车即可）"
        show-password
        @keyup.enter="handleUnlock"
      />
      <template #footer>
        <el-button type="primary" @click="handleUnlock">解锁</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.main-layout {
  width: 100%;
  height: 100vh;
  display: flex;
  overflow: hidden;
  background-color: var(--i2-bg-page);
}

.layout-main {
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.layout-workspace {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.layout-content {
  flex: 1;
  padding: 0 18px 18px;
  display: flex;
  flex-direction: column;
}

.drawer-task-card {
  padding: 12px 14px;
  border: 1px solid #e6ebf2;
  border-radius: 6px;
  margin-bottom: 12px;

  .task-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }

  .task-title {
    font-weight: 500;
    color: #303133;
  }

  .task-meta {
    font-size: 12px;
    color: #86909c;
    margin-bottom: 6px;
  }
}

.notify-drawer-header {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.notify-item {
  padding: 10px 12px;
  border-bottom: 1px solid #f0f2f5;

  &.is-unread {
    background: #f5f9ff;
    border-left: 3px solid var(--i2-primary);
  }

  .notify-title {
    font-size: 13px;
    color: #303133;
    margin-bottom: 4px;
  }

  .notify-time {
    font-size: 12px;
    color: #86909c;
  }
}
</style>
