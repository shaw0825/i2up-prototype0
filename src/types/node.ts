export type NodeRoleType = 'control' | 'backup' | 'storage' | 'agent'

export type NodeStatus = 'online' | 'offline' | 'warning'

export interface NodeItem {
  id: string
  name: string
  roles: NodeRoleType[]
  status: NodeStatus
  hostname: string
  addressType: string
  address: string
  os: string
  softwareVersion: string
  kernelVersion: string
  businessGroup: string
  owner: string
  cpuCores?: number
  memoryGb?: number
  diskUsagePercent?: number
  lastHeartbeat?: string
  description?: string
}
