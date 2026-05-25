<!--
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-11-11 13:52:41
 * @LastEditors: zkc
 * @LastEditTime: 2022-11-27 16:13:48
 * @input: no param
 * @out: no param
-->
<template>
  <div class="sidebar-box">
    <div
      class="sidebar-item"
      v-for="(sidebarItem, index) in sidebarList"
      :key="index"
    >
      <div
        @click="sidebarSelect(sidebarItem, index)"
        :class="
          subscript === index ? 'sidebar-item-box pitchOn' : 'sidebar-item-box'
        "
        :style="index > 0 ? distance : ''"
      >
      <i v-if="sidebarItem.name!=='暂无数据'" class="iconfont" style="margin-right:4px" :class="sidebarItem.iconClass"></i>
      <p v-if="sidebarItem.name!=='暂无数据'">{{ sidebarItem.name }}</p>
      <p v-if="sidebarItem.name=='暂无数据'">{{ sidebarItem.name }} </p>
      </div>
    </div>
  </div>
</template>
<script>
import { MenuItems } from "../../model/MenuItem";
export default {
  name:"UCLeftMenu",
  data() {
    return {
      //数据
      sidebarList: [],
      //间距
      distance: "margin-top:0",
      //根据下标判断选中，默认为第一个
      subscript: 0,
    };
  },
  methods: {
    //初始化侧边栏数据
    init(data) {
      if(data){
        this.sidebarList = data
      }else{
        this.sidebarList = MenuItems.menuItem().objects
      }
    },
    // 选中
    sidebarSelect(sidebarItem, index) {
      let type = {
        name:'menu',
        type:sidebarItem.macroId
      }
      this.$emit("catalogueId",sidebarItem)
      this.subscript = index;
    },
  },
  mounted() {
    //初始化数据
    this.init();
  },
};
</script>
<style lang="less" scoped>
.sidebar-box {
  font-size: 0.8rem;
    p{
        text-indent: 0;
        margin: 0;
    }
  .sidebar-item {
    height:40px;
    text-align: left;
    cursor: default;
    color:white
  }
  .sidebar-item-box {
    // margin-left: 5%;
    height: 100%;
    display: flex;
    align-items: center;
    padding-left: 8%;
    cursor: default;
    height: 40px;
    line-height: 40px;
    font-size: 14px;
  }
  .pitchOn {
    background-color: #dbe4fe;
    // border-start-start-radius: 100vh;
    // border-bottom-left-radius: 100vh;
    color: #4d99f1;
    cursor: default;
  }
  .sidebar-item-box:hover {
    color: #4d99f1;
  }
}
</style>
