export type PrototypeStatus = 'implemented' | 'planned' | 'draft'

export interface PrototypeMeta {
  /** 原型模块说明，便于产品经理补充需求背景 */
  description?: string
  /** 当前原型完成状态 */
  status?: PrototypeStatus
  /** 建议的原型页面形态：列表管理页 / 仪表盘 / 表单配置 / 拓扑监控 */
  pattern?: 'crud-table' | 'dashboard' | 'config-form' | 'topology'
  /** 核心业务要素（用于空白原型页展示字段与操作清单） */
  suggestedColumns?: string[]
  suggestedActions?: string[]
}

export interface MenuItem {
  id: string
  title: string
  path: string
  icon?: string
  componentKey?: string
  children?: MenuItem[]
  prototype?: PrototypeMeta
}
