<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { PrototypeMeta } from '@/types/menu'
import PrototypeScaffoldView from '@/components/PrototypeScaffoldView.vue'

const route = useRoute()

const pageTitle = computed(() => (route.meta.title as string) || '产品原型模块')
const prototypeMeta = computed(() => route.meta.prototype as PrototypeMeta | undefined)
</script>

<template>
  <PrototypeScaffoldView :title="pageTitle" :path="route.path" :meta="prototypeMeta" />
</template>
