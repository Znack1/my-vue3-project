<template>
  <div class="div_home">
    <!-- 左侧菜单（预留） -->
    <!-- <UCLeftMenu ref="leftMenu" class="menu" /> -->

    <!-- 地图容器 -->
    <!-- <UCMap class="mapbox" /> -->

    <!-- 页面标题 -->
    <div class="mapTitle">设备分布图</div>
  </div>
</template>
<script setup>
// import UCMap from '../components/home/UCMap.vue'
</script>
<style lang="less" scoped>
.div_home {
  width: 100%;
  height: 100%;
  background: rgb(200, 200, 200);
  position: relative;

  .menu {
    float: left;
    width: 260px;
    height: 100%;
    background: #42475b;
  }

  .mapbox {
    width: 100%;
    height: 100%;
  }

  .mapTitle {
    position: absolute;
    left: 0;
    top: 10px;
    width: 100%;
    text-align: center;
    font-size: 24px;
    color: white;
    font-weight: 700;
    pointer-events: none; /* 不影响地图操作 */
  }
}
</style>