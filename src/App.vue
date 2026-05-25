<!--
 * @Descripttion: 
 * @version: 
 * @Author: zkc
 * @Date: 2026-05-11 17:47:45
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-12 23:50:29
-->
<template>
    <!-- 非登录页显示 Header -->
    <UCHeader v-if="showHeader" />

    <!-- 主内容区 -->
    <div class="divRouter" :class="{ 'no-header': !showHeader }">
      <router-view />
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import UCHeader from './views/UCHeader.vue'
import { SystemConfig } from './config/SystemConfig'

SystemConfig.getInstance().init()


const route = useRoute()

const showHeader = computed(() => {
  return route?.meta?.showHeader !== false
})

</script>

<style lang="less">
#app {
  width: 100%;
  height: 100%;
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f4f3f9;
}

/* 主内容区域 */
.divRouter {
  width: 100%;
  height: calc(100% - 60px);

  &.no-header {
    height: 100%;
  }
}
</style>