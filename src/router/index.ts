import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { flattenMenuItems } from '@/config/menu'
import MainLayout from '@/layouts/MainLayout.vue'

const explicitViewMap: Record<string, () => Promise<unknown>> = {
  OverviewView: () => import('@/views/overview/OverviewView.vue'),
  NodeManagementView: () => import('@/views/resource/NodeManagementView.vue'),
}

const leafRoutes: RouteRecordRaw[] = flattenMenuItems()
  .filter((item) => !item.children?.length)
  .map((item) => ({
    path: item.path,
    name: item.id,
    component:
      item.componentKey && explicitViewMap[item.componentKey]
        ? explicitViewMap[item.componentKey]
        : () => import('@/views/common/ModulePrototypeView.vue'),
    meta: {
      menuId: item.id,
      title: item.title,
      prototype: item.prototype,
    },
  }))

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: MainLayout,
      redirect: '/resource/dr-backup/nodes',
      children: leafRoutes,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/resource/dr-backup/nodes',
    },
  ],
})

export default router
