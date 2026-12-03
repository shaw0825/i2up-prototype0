<script setup lang="ts">
defineProps<{
  collapsed?: boolean
}>()
</script>

<template>
  <div class="brand-logo" :class="{ 'is-collapsed': collapsed }">
    <svg class="brand-mark" viewBox="0 0 36 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Outer dynamic ring -->
      <path
        d="M5.5 20.5C3.5 16 5.2 9.5 10.6 6.2C16.2 2.8 23.8 3.6 28.4 8.2"
        stroke="#F39800"
        stroke-width="2.8"
        stroke-linecap="round"
      />
      <path
        d="M30.5 11.5C32 16.5 29.5 22.8 23.8 25.5C18.1 28.2 11.2 26.8 7.5 22.8"
        stroke="#1882FF"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <!-- i2 monogram -->
      <circle cx="12.5" cy="11.2" r="1.7" fill="#1882FF" />
      <rect x="11.1" y="14.2" width="2.8" height="7.5" rx="1.2" fill="#1882FF" />
      <path
        d="M17.2 13.5C17.2 11.5 18.8 10.3 21 10.3C23.1 10.3 24.6 11.5 24.6 13.3C24.6 14.9 23.6 16 21.6 17.3L19.4 18.8H24.8V21.1H16.8V19.1L20.3 16.4C21.7 15.3 22.3 14.5 22.3 13.5C22.3 12.6 21.7 12.1 20.8 12.1C19.9 12.1 19.3 12.7 19.2 13.8H17.2V13.5Z"
        fill="#F39800"
      />
    </svg>
    <div v-if="!collapsed" class="brand-text">
      <div class="brand-title">
        <span class="title-main">information</span><span class="title-num">2</span>
      </div>
      <div class="brand-sub">Double Information Double Value</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.brand-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  user-select: none;
  overflow: hidden;

  &.is-collapsed {
    justify-content: center;
  }
}

.brand-mark {
  width: 30px;
  height: 25px;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-title {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.3px;
  color: #1f2d3d;

  .title-num {
    color: #f39800;
    font-size: 13px;
    vertical-align: super;
    margin-left: 1px;
  }
}

.brand-sub {
  font-size: 7.5px;
  color: #8c96a5;
  letter-spacing: 0.1px;
  white-space: nowrap;
}
</style>
