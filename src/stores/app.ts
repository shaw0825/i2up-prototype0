import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface AsyncTaskRecord {
  id: string
  title: string
  target: string
  progress: number
  status: 'running' | 'success' | 'failed'
  startTime: string
}

export interface SyncCallLog {
  id: string
  api: string
  target: string
  durationMs: number
  status: '200 OK' | 'ERROR'
  timestamp: string
}

export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false)
  const productModule = ref('容灾备份')
  const themeColor = ref('#1882ff')
  const language = ref<'zh-CN' | 'en-US'>('zh-CN')
  const locked = ref(false)
  const unreadNotifications = ref(63)
  const showStatusBar = ref(true)
  const softwareVersion = ref('9.1.7.0-16984')
  const licenseInfo = ref('40-5960498149762271711 将在 2027-12-10 过期')

  const asyncTasks = ref<AsyncTaskRecord[]>([
    {
      id: 'AT-20261203-01',
      title: '节点状态批量刷新',
      target: '172.20.71.132 等 7 个节点',
      progress: 100,
      status: 'success',
      startTime: '2026-12-03 21:38:12',
    },
    {
      id: 'AT-20261203-02',
      title: '节点软件版本校验',
      target: 'oracle6684 (172.20.66.84)',
      progress: 72,
      status: 'running',
      startTime: '2026-12-03 21:44:05',
    },
  ])

  const syncLogs = ref<SyncCallLog[]>([
    {
      id: 'SL-001',
      api: 'GET /api/v1/nodes?page=1&limit=20',
      target: '节点管理',
      durationMs: 42,
      status: '200 OK',
      timestamp: '2026-12-03 21:44:20',
    },
    {
      id: 'SL-002',
      api: 'POST /api/v1/nodes/heartbeat',
      target: 'i2box132',
      durationMs: 18,
      status: '200 OK',
      timestamp: '2026-12-03 21:43:58',
    },
    {
      id: 'SL-003',
      api: 'GET /api/v1/license/status',
      target: '许可服务',
      durationMs: 11,
      status: '200 OK',
      timestamp: '2026-12-03 21:41:02',
    },
  ])

  function setThemeColor(color: string) {
    themeColor.value = color
    document.documentElement.style.setProperty('--i2-primary', color)
    document.documentElement.style.setProperty('--el-color-primary', color)
  }

  function addSyncLog(api: string, target: string, durationMs = 28) {
    syncLogs.value.unshift({
      id: `SL-${Date.now().toString().slice(-4)}`,
      api,
      target,
      durationMs,
      status: '200 OK',
      timestamp: new Date().toLocaleString('zh-CN', { hour12: false }),
    })
  }

  function addAsyncTask(title: string, target: string) {
    const id = `AT-${Date.now().toString().slice(-6)}`
    asyncTasks.value.unshift({
      id,
      title,
      target,
      progress: 100,
      status: 'success',
      startTime: new Date().toLocaleString('zh-CN', { hour12: false }),
    })
  }

  return {
    sidebarCollapsed,
    productModule,
    themeColor,
    language,
    locked,
    unreadNotifications,
    showStatusBar,
    softwareVersion,
    licenseInfo,
    asyncTasks,
    syncLogs,
    setThemeColor,
    addSyncLog,
    addAsyncTask,
  }
})
