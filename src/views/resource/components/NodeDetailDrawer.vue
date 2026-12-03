<script setup lang="ts">
import type { NodeItem } from '@/types/node'
import NodeRoleIcons from '@/components/NodeRoleIcons.vue'

defineProps<{
  visible: boolean
  node: NodeItem | null
}>()

const emit = defineEmits<{
  (e: 'update:visible', val: boolean): void
}>()

const statusTextMap: Record<NodeItem['status'], string> = {
  online: '在线',
  warning: '告警',
  offline: '离线',
}
</script>

<template>
  <el-drawer
    :model-value="visible"
    :title="`节点详情 - ${node?.name ?? ''}`"
    size="480px"
    @update:model-value="(val: boolean) => emit('update:visible', val)"
  >
    <template v-if="node">
      <el-descriptions :column="1" border size="small">
        <el-descriptions-item label="节点名称">{{ node.name }}</el-descriptions-item>
        <el-descriptions-item label="主机名">{{ node.hostname }}</el-descriptions-item>
        <el-descriptions-item label="节点角色">
          <NodeRoleIcons :roles="node.roles" />
        </el-descriptions-item>
        <el-descriptions-item label="当前状态">{{ statusTextMap[node.status] }}</el-descriptions-item>
        <el-descriptions-item label="节点地址">
          <span class="addr-pill">{{ node.addressType }}:{{ node.address }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="操作系统">{{ node.os }}</el-descriptions-item>
        <el-descriptions-item label="软件版本">{{ node.softwareVersion }}</el-descriptions-item>
        <el-descriptions-item label="内核版本">{{ node.kernelVersion }}</el-descriptions-item>
        <el-descriptions-item label="所属业务组">{{ node.businessGroup }}</el-descriptions-item>
        <el-descriptions-item label="所有者">{{ node.owner }}</el-descriptions-item>
        <el-descriptions-item label="最近心跳">{{ node.lastHeartbeat || '2026-12-03 21:45:10' }}</el-descriptions-item>
        <el-descriptions-item label="备注">{{ node.description || '—' }}</el-descriptions-item>
      </el-descriptions>

      <div class="resource-metrics">
        <div class="metric-title">节点资源水位（模拟监控）</div>
        <div class="metric-row">
          <span>CPU（{{ node.cpuCores ?? 16 }} 核）</span>
          <el-progress :percentage="28" :stroke-width="8" />
        </div>
        <div class="metric-row">
          <span>内存（{{ node.memoryGb ?? 64 }} GB）</span>
          <el-progress :percentage="46" :stroke-width="8" />
        </div>
        <div class="metric-row">
          <span>存储池占用</span>
          <el-progress :percentage="node.diskUsagePercent ?? 40" :stroke-width="8" />
        </div>
      </div>
    </template>
  </el-drawer>
</template>

<style scoped lang="scss">
.addr-pill {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  color: var(--i2-primary);
  background: var(--i2-primary-light-bg);
  border: 1px solid var(--i2-primary-light-border);
}

.resource-metrics {
  margin-top: 20px;
  padding: 14px;
  background: #f8fafd;
  border-radius: 6px;
  border: 1px solid #e9eef5;

  .metric-title {
    font-size: 13px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 12px;
  }

  .metric-row {
    margin-bottom: 10px;
    font-size: 12px;
    color: #4e5969;

    span {
      display: block;
      margin-bottom: 4px;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
