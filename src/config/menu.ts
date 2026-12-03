import type { MenuItem } from '@/types/menu'

export const MENU_TREE: MenuItem[] = [
  {
    id: 'overview',
    title: '总览',
    path: '/overview',
    icon: 'HomeFilled',
    componentKey: 'OverviewView',
    prototype: {
      description: '容灾备份平台全局工作台，汇总节点健康状态、备份任务走势、存储容量及近期告警。',
      status: 'implemented',
      pattern: 'dashboard',
    },
  },
  {
    id: 'reports',
    title: '统计报表',
    path: '/reports',
    icon: 'DataAnalysis',
    children: [
      {
        id: 'reports-summary',
        title: '运维总览报表',
        path: '/reports/summary',
        prototype: {
          description: '按日/周/月统计容灾复制、定时备份成功率、RPO/RTO 达标情况。',
          status: 'draft',
          pattern: 'dashboard',
          suggestedColumns: ['统计周期', '任务类型', '成功数', '失败数', '平均耗时', '传输总量'],
          suggestedActions: ['导出报表', '订阅发送', '周期筛选'],
        },
      },
      {
        id: 'reports-capacity',
        title: '容量趋势分析',
        path: '/reports/capacity',
        prototype: {
          description: '分析各存储池与备份介质容量增长预测。',
          status: 'planned',
          pattern: 'dashboard',
          suggestedColumns: ['存储池名称', '总容量', '已用容量', '重删压缩比', '预计耗尽天数'],
          suggestedActions: ['导出PDF', '刷新预测'],
        },
      },
    ],
  },
  {
    id: 'message-center',
    title: '消息中心',
    path: '/messages',
    icon: 'ChatDotSquare',
    children: [
      {
        id: 'messages-list',
        title: '系统通知',
        path: '/messages/list',
        prototype: {
          description: '集中查看节点异常、任务告警、License 过期提醒等平台通知消息。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['消息级别', '标题', '来源模块', '触发时间', '阅读状态'],
          suggestedActions: ['全部已读', '删除', '告警规则配置'],
        },
      },
      {
        id: 'messages-subscribe',
        title: '消息订阅设置',
        path: '/messages/subscribe',
        prototype: {
          description: '配置邮件、短信、企业微信、Webhook 等告警通知通道与订阅策略。',
          status: 'planned',
          pattern: 'config-form',
          suggestedColumns: ['订阅人', '通知渠道', '告警级别', '启用状态'],
          suggestedActions: ['新建订阅', '测试发送'],
        },
      },
    ],
  },
  {
    id: 'resource',
    title: '资源管理',
    path: '/resource',
    icon: 'Setting',
    children: [
      {
        id: 'resource-dr-backup',
        title: '容灾备份资源',
        path: '/resource/dr-backup',
        children: [
          {
            id: 'node-management',
            title: '节点管理',
            path: '/resource/dr-backup/nodes',
            componentKey: 'NodeManagementView',
            prototype: {
              description: '管理容灾备份体系中的控制节点、生产节点、备端节点与代理节点。',
              status: 'implemented',
              pattern: 'crud-table',
            },
          },
          {
            id: 'production-cluster',
            title: '生产集群',
            path: '/resource/dr-backup/clusters',
            prototype: {
              description: '纳管 RAC、MSCS、RoseHA 等高可用生产集群并识别主备节点状态。',
              status: 'draft',
              pattern: 'crud-table',
              suggestedColumns: ['集群名称', '集群类型', '成员节点', 'VIP地址', '状态', '所有者'],
              suggestedActions: ['新建', '刷新', '删除', '节点切换测试'],
            },
          },
          {
            id: 'dto-host',
            title: 'DTO 主机',
            path: '/resource/dr-backup/dto-hosts',
            prototype: {
              description: '管理数据迁移与高速传输专用的 DTO 主机资源。',
              status: 'planned',
              pattern: 'crud-table',
              suggestedColumns: ['主机名', '管理IP', '数据IP', '传输带宽上限', '状态'],
              suggestedActions: ['新建', '刷新', '删除', '链路测速'],
            },
          },
          {
            id: 'nas-device',
            title: 'NAS设备',
            path: '/resource/dr-backup/nas-devices',
            prototype: {
              description: '纳管用于非结构化文件备份与同步的 NAS 存储设备（NFS / CIFS）。',
              status: 'planned',
              pattern: 'crud-table',
              suggestedColumns: ['设备名称', '协议类型', '共享路径', '挂载状态', '可用容量'],
              suggestedActions: ['新建', '连接测试', '删除'],
            },
          },
          {
            id: 'dump-config',
            title: '转储配置管理',
            path: '/resource/dr-backup/dump-config',
            prototype: {
              description: '配置数据库归档日志或临时转储目录与清理策略。',
              status: 'planned',
              pattern: 'crud-table',
              suggestedColumns: ['配置名称', '关联节点', '转储目录', '保留策略', '状态'],
              suggestedActions: ['新建', '编辑', '删除'],
            },
          },
          {
            id: 'lanfree-channel',
            title: 'LANFREE通道',
            path: '/resource/dr-backup/lanfree',
            prototype: {
              description: '管理基于光纤 SAN 的 LAN-Free 高速直连备份通道。',
              status: 'planned',
              pattern: 'crud-table',
              suggestedColumns: ['通道名称', '源端HBA WWN', '目标存储端口', '带宽', '状态'],
              suggestedActions: ['新建', '扫描通道', '删除'],
            },
          },
        ],
      },
      {
        id: 'container-cluster',
        title: '容器集群',
        path: '/resource/containers',
        prototype: {
          description: '纳管 Kubernetes / OpenShift 容器集群用于有状态应用备份与迁移。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['集群名称', 'K8s版本', 'API Server', '节点数', '状态'],
          suggestedActions: ['导入Kubeconfig', '刷新', '删除'],
        },
      },
      {
        id: 'script-management',
        title: '脚本管理',
        path: '/resource/scripts',
        prototype: {
          description: '管理容灾切换前后置脚本（Pre/Post Script）与自定义校验脚本。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['脚本名称', '适用系统', '脚本类型', '最近更新人', '更新时间'],
          suggestedActions: ['新建脚本', '导入', '批量删除', '语法预览'],
        },
      },
      {
        id: 'virtualization-management',
        title: '虚拟化管理',
        path: '/resource/virtualization',
        prototype: {
          description: '纳管 VMware vCenter、FusionCompute、OpenStack、超融合等虚拟化平台。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['平台名称', '虚拟化类型', '连接地址', '主机/VM数量', '状态'],
          suggestedActions: ['注册平台', '同步资产', '编辑', '删除'],
        },
      },
      {
        id: 'bigdata-management',
        title: '大数据管理',
        path: '/resource/bigdata',
        prototype: {
          description: '纳管 Hadoop、Hive、HBase、ClickHouse 等大数据集群数据源。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['集群名称', '组件类型', 'NameNode地址', '认证方式', '状态'],
          suggestedActions: ['新建', '连通性检测', '删除'],
        },
      },
      {
        id: 'proxy-management',
        title: '代理管理',
        path: '/resource/proxies',
        prototype: {
          description: '管理无代理备份或跨网段穿透所需的代理服务器（Backup Proxy）。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['代理名称', '所属节点', '并发槽位', '当前负载', '状态'],
          suggestedActions: ['注册代理', '刷新', '删除'],
        },
      },
      {
        id: 'network-planning',
        title: '网络规划',
        path: '/resource/network',
        prototype: {
          description: '规划业务网、管理网、复制专网的网段映射与端口策略。',
          status: 'planned',
          pattern: 'topology',
          suggestedColumns: ['规划名称', '源网段', '目标网段', '带宽限制', '状态'],
          suggestedActions: ['新建映射', '导出拓扑'],
        },
      },
      {
        id: 'business-group',
        title: '业务组管理',
        path: '/resource/business-groups',
        prototype: {
          description: '按业务系统对节点、主机、策略进行分组管理与权限隔离。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['业务组名称', '关联节点数', '关联任务数', '负责人', '创建时间'],
          suggestedActions: ['新建业务组', '分配资源', '删除'],
        },
      },
      {
        id: 'instance-application',
        title: '实例&应用',
        path: '/resource/instances',
        prototype: {
          description: '自动发现或手动纳管 Oracle、MySQL、PostgreSQL、达梦、SQL Server 等数据库实例。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['实例名称', '数据库类型', '所在节点', '端口', '认证状态'],
          suggestedActions: ['添加实例', '自动扫描', '连接测试', '删除'],
        },
      },
      {
        id: 'resource-auth',
        title: '资源授权',
        path: '/resource/authorization',
        prototype: {
          description: '管理多租户/子用户对计算节点、存储池及备份副本的细粒度访问权限。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['被授权用户', '资源类型', '资源名称', '权限范围', '授权时间'],
          suggestedActions: ['批量授权', '收回权限'],
        },
      },
      {
        id: 'data-cleanup',
        title: '数据清理',
        path: '/resource/cleanup',
        prototype: {
          description: '定期扫描并清理过期备份集、孤儿快照与冗余校验文件。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['清理任务名', '目标存储', '可释放空间', '上次执行', '状态'],
          suggestedActions: ['立即扫描', '执行清理'],
        },
      },
    ],
  },
  {
    id: 'storage',
    title: '存储管理',
    path: '/storage',
    icon: 'Coin',
    children: [
      {
        id: 'storage-pool',
        title: '存储池管理',
        path: '/storage/pools',
        prototype: {
          description: '管理本地磁盘池、重删存储池、对象存储池及容量水位告警。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['存储池名称', '类型', '所属节点', '总容量/已用', '重删率', '状态'],
          suggestedActions: ['新建存储池', '扩容', '性能检测', '删除'],
        },
      },
      {
        id: 'storage-tape',
        title: '磁带库管理',
        path: '/storage/tape',
        prototype: {
          description: '管理物理磁带库、虚拟带库 VTL 驱动器与槽位介质。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['带库名称', '机械手状态', '驱动器数', '空闲槽位', '在线状态'],
          suggestedActions: ['扫描带库', '盘点介质'],
        },
      },
    ],
  },
  {
    id: 'dr-migration',
    title: '容灾&迁移',
    path: '/dr-migration',
    icon: 'DocumentCopy',
    children: [
      {
        id: 'dr-cdp',
        title: 'CDP 持续数据保护',
        path: '/dr-migration/cdp',
        prototype: {
          description: '配置字节级/块级实时复制与任意时间点（RPO 秒级）回滚演练。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['规则名称', '源端节点', '备端节点', '复制延迟', '快照数', '状态'],
          suggestedActions: ['新建规则', '启动/暂停', '故障演练', '接管切换'],
        },
      },
      {
        id: 'dr-ha',
        title: '高可用切换',
        path: '/dr-migration/ha',
        prototype: {
          description: '管理应用级高可用心跳监测与主备自动/手动切换策略。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['高可用组', '主节点', '备节点', '服务VIP', '切换模式', '状态'],
          suggestedActions: ['新建HA', '主备切换', '查看拓扑'],
        },
      },
      {
        id: 'dr-migration-task',
        title: '整机迁移',
        path: '/dr-migration/migration',
        prototype: {
          description: 'P2V / V2V / V2C 跨平台热迁移任务管理与割接窗口调度。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['迁移名称', '源主机', '目标平台', '同步进度', '状态'],
          suggestedActions: ['新建迁移', '最终割接', '删除'],
        },
      },
    ],
  },
  {
    id: 'backup-recovery',
    title: '备份&恢复',
    path: '/backup',
    icon: 'Monitor',
    children: [
      {
        id: 'backup-jobs',
        title: '备份任务',
        path: '/backup/jobs',
        prototype: {
          description: '管理文件、数据库、虚拟机、容器的定时全量/增量/合成备份任务。',
          status: 'draft',
          pattern: 'crud-table',
          suggestedColumns: ['任务名称', '备份类型', '数据源', '目标存储', '调度策略', '最近状态'],
          suggestedActions: ['新建备份', '立即执行', '暂停', '删除'],
        },
      },
      {
        id: 'recovery-jobs',
        title: '恢复管理',
        path: '/backup/recovery',
        prototype: {
          description: '基于时间点副本发起原机恢复、异机恢复、细粒度文件/表级恢复与即时挂载。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['恢复任务', '源备份点', '目标节点', '恢复进度', '耗时', '状态'],
          suggestedActions: ['发起恢复', '即时拉起验证', '取消'],
        },
      },
    ],
  },
  {
    id: 'cloud-dr',
    title: '云灾备',
    path: '/cloud-dr',
    icon: 'Cloudy',
    children: [
      {
        id: 'cloud-accounts',
        title: '云账号纳管',
        path: '/cloud-dr/accounts',
        prototype: {
          description: '配置阿里云、华为云、腾讯云、AWS、天翼云等云平台凭证与地域资源。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['账号别名', '云厂商', 'Region', '连接状态', '所有者'],
          suggestedActions: ['添加云账号', '同步云主机', '删除'],
        },
      },
      {
        id: 'cloud-recovery-drill',
        title: '云端演练编排',
        path: '/cloud-dr/drill',
        prototype: {
          description: '编排多虚拟机/数据库在云端隔离网络中的自动化拉起与业务验证流程。',
          status: 'planned',
          pattern: 'topology',
          suggestedColumns: ['编排方案', '包含主机数', '预计RTO', '最近演练结果'],
          suggestedActions: ['新建编排', '一键演练', '导出演练报告'],
        },
      },
    ],
  },
  {
    id: 'data-archiving',
    title: '数据归档',
    path: '/archiving',
    icon: 'FolderOpened',
    children: [
      {
        id: 'archiving-policy',
        title: '归档策略',
        path: '/archiving/policy',
        prototype: {
          description: '面向冷数据与合规保留需求，将历史备份转存至对象存储或蓝光/磁带介质。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['策略名称', '源数据', '归档介质', '保留年限', '状态'],
          suggestedActions: ['新建策略', '立即归档', '删除'],
        },
      },
    ],
  },
  {
    id: 'security',
    title: '安全管理',
    path: '/security',
    icon: 'Lock',
    children: [
      {
        id: 'security-ransomware',
        title: '防勒索检测',
        path: '/security/ransomware',
        prototype: {
          description: '检测备份副本异常加密熵值与不可变存储锁定（WORM）合规状态。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['检测策略', '监控对象', '异常指标', '最近扫描时间', '状态'],
          suggestedActions: ['开启防篡改锁定', '立即扫描'],
        },
      },
      {
        id: 'security-audit',
        title: '三员审计日志',
        path: '/security/audit',
        prototype: {
          description: '记录系统管理员、安全保密员、安全审计员的操作流水与登录审计。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['操作时间', '操作员', '客户端IP', '操作模块', '动作详情', '结果'],
          suggestedActions: ['导出审计日志', '高级筛选'],
        },
      },
    ],
  },
  {
    id: 'system',
    title: '系统管理',
    path: '/system',
    icon: 'Tools',
    children: [
      {
        id: 'system-users',
        title: '用户与角色',
        path: '/system/users',
        prototype: {
          description: '管理平台账号、RBAC 角色权限及双因素认证策略。',
          status: 'planned',
          pattern: 'crud-table',
          suggestedColumns: ['用户名', '角色', '邮箱', '状态', '最后登录时间'],
          suggestedActions: ['新建用户', '分配角色', '重置密码'],
        },
      },
      {
        id: 'system-license',
        title: '许可管理',
        path: '/system/license',
        prototype: {
          description: '查看当前授权码、模块配额使用情况及到期时间（2027-12-10）。',
          status: 'draft',
          pattern: 'config-form',
          suggestedColumns: ['授权模块', '已用配额', '总配额', '过期时间'],
          suggestedActions: ['导入新许可', '导出机器码'],
        },
      },
    ],
  },
]

/** 扁平化获取所有叶子或可访问路由节点 */
export function flattenMenuItems(items: MenuItem[] = MENU_TREE): MenuItem[] {
  const result: MenuItem[] = []
  for (const item of items) {
    result.push(item)
    if (item.children?.length) {
      result.push(...flattenMenuItems(item.children))
    }
  }
  return result
}

/** 根据路径查找面包屑路径chain */
export function findBreadcrumbChain(path: string, items: MenuItem[] = MENU_TREE): MenuItem[] {
  for (const item of items) {
    if (item.path === path) {
      return [item]
    }
    if (item.children?.length) {
      const childChain = findBreadcrumbChain(path, item.children)
      if (childChain.length > 0) {
        return [item, ...childChain]
      }
    }
  }
  return []
}
