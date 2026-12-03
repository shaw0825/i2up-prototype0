<script setup lang="ts">
import { useRouter } from 'vue-router'
import { INITIAL_NODES } from '@/mock/nodes'
import { MENU_TREE, flattenMenuItems } from '@/config/menu'
import { Monitor, Connection, Coin, Warning, ArrowRight } from '@element-plus/icons-vue'

const router = useRouter()

const allModules = flattenMenuItems(MENU_TREE).filter((m) => !m.children?.length)

const summaryCards = [
  {
    title: '受保护节点总数',
    value: String(INITIAL_NODES.length),
    sub: '全部在线 · 心跳正常',
    color: '#1882ff',
    icon: Monitor,
    to: '/resource/dr-backup/nodes',
  },
  {
    title: 'CDP 实时复制规则',
    value: '12',
    sub: '平均 RPO < 3s · 0 异常',
    color: '#22c55e',
    icon: Connection,
    to: '/dr-migration/cdp',
  },
  {
    title: '存储池可用容量',
    value: '68.4 TB',
    sub: '总容量 120 TB · 重删比 3.2:1',
    color: '#0ea5e9',
    icon: Coin,
    to: '/storage/pools',
  },
  {
    title: '未读告警通知',
    value: '63',
    sub: '含 1 条软件版本升级建议',
    color: '#dfa842',
    icon: Warning,
    to: '/messages/list',
  },
]
</script>

<template>
  <div class="overview-page">
    <!-- Top Metric Cards -->
    <el-row :gutter="14">
      <el-col v-for="card in summaryCards" :key="card.title" :xs="24" :sm="12" :lg="6">
        <div class="stat-card" @click="router.push(card.to)">
          <div class="stat-meta">
            <div class="stat-title">{{ card.title }}</div>
            <div class="stat-value" :style="{ color: card.color }">{{ card.value }}</div>
            <div class="stat-sub">{{ card.sub }}</div>
          </div>
          <div class="stat-icon" :style="{ backgroundColor: `${card.color}15`, color: card.color }">
            <el-icon :size="22"><component :is="card.icon" /></el-icon>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- Prototype Module Map -->
    <div class="panel-card">
      <div class="panel-header">
        <div>
          <div class="panel-title">容灾备份产品原型模块地图</div>
          <div class="panel-desc">
            点击任意模块可快速跳转预览；「节点管理」为高保真交互示例，其余模块已预置标准化脚手架与字段清单。
          </div>
        </div>
        <el-button type="primary" size="small" @click="router.push('/resource/dr-backup/nodes')">
          进入节点管理
          <el-icon class="el-icon--right"><ArrowRight /></el-icon>
        </el-button>
      </div>

      <div class="module-grid">
        <div
          v-for="mod in allModules"
          :key="mod.id"
          class="module-item"
          @click="router.push(mod.path)"
        >
          <div class="module-top">
            <span class="module-name">{{ mod.title }}</span>
            <el-tag
              :type="mod.prototype?.status === 'implemented' ? 'success' : mod.prototype?.status === 'draft' ? 'warning' : 'info'"
              size="small"
            >
              {{
                mod.prototype?.status === 'implemented'
                  ? '高保真'
                  : mod.prototype?.status === 'draft'
                    ? '原型中'
                    : '脚手架'
              }}
            </el-tag>
          </div>
          <div class="module-path">{{ mod.path }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.overview-page {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.stat-card {
  background: #ffffff;
  border: 1px solid #edf0f5;
  border-radius: 6px;
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(24, 130, 255, 0.08);
  }
}

.stat-title {
  font-size: 13px;
  color: #4e5969;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 26px;
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: 4px;
}

.stat-sub {
  font-size: 12px;
  color: #86909c;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.panel-card {
  background: #ffffff;
  border: 1px solid #edf0f5;
  border-radius: 6px;
  padding: 18px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.panel-title {
  font-size: 15px;
  font-weight: 600;
  color: #1d2129;
  margin-bottom: 4px;
}

.panel-desc {
  font-size: 12.5px;
  color: #86909c;
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
}

.module-item {
  padding: 11px 13px;
  border: 1px solid #e8edf4;
  border-radius: 6px;
  background: #fafcff;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;

  &:hover {
    border-color: var(--i2-primary);
    background: var(--i2-primary-light-bg);
  }
}

.module-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.module-name {
  font-size: 13px;
  font-weight: 500;
  color: #1d2129;
}

.module-path {
  font-size: 11.5px;
  color: #86909c;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
</style>
