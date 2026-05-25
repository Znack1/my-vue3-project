<!--
 * @Author: your name
 * @Date: 2020-02-27 22:11:32
 * @LastEditTime: 2026-05-12 23:37:24
 * @LastEditors: zkc
 * @Description: In User Settings Edit
 * @FilePath: \html\src\components\Main.vue
 -->
<!--  -->
<template>
  <div class="divHeader">
    <div class="divLogoBox">
      <img src="../assets/images/header/headbg_left.png" style="width:242px;height:40px;">
    </div>
    <div class="menuDiv">
      <el-menu :default-active="activeIndex" style="width:65%" mode="horizontal" background-color="transparent"
        text-color="#ffffff" active-text-color="#fff" router>
        <el-menu-item index="/home">
          <i class="iconfont icon-leibiefenlei"></i>
          <span >首页</span>
        </el-menu-item>
        <!-- <el-menu-item index="/deviceManage">
          <i class="iconfont icon-yizhangtu"></i>
          <span >设备管理</span>
        </el-menu-item>
        <el-menu-item index="/logs">
          <i class="iconfont icon-shujufenxizhongxin"></i>
          <span >运行日志测试</span>
        </el-menu-item>
        <el-menu-item index="/usermanager">
          <i class="iconfont icon-shujufenxizhongxin"></i>
          <span >用户管理</span>
        </el-menu-item> -->
      </el-menu>
    </div>
    <div class="rightBox">
      <div class="userHeaderImg">

      </div>
      <div class="userContent">
        <div class="userName">Admin</div>
        <!-- <div class="userStatus">
          <div class="statusItem">
            <span class="circle"></span>在线
          </div>
          <div class="statusItem">
            <span class="circle circleRed"></span>
            注销
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { STORAGE_KEYS } from '@/constants/storageKeys'
import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import  CustomUser from '../model/CustomUser'

/* -----------------------------
 * 响应式数据
 * ----------------------------- */
const loginName = ref('超级管理员')
const activeIndex = ref('')

/* -----------------------------
 * Router
 * ----------------------------- */
const route = useRoute()
const router = useRouter()

/* -----------------------------
 * 初始化
 * ----------------------------- */
onMounted(() => {
  loginName.value =
    sessionStorage.getItem(STORAGE_KEYS.USERNAME) ||
    '超级管理员'
  updateActiveIndex(route.path)
})

/* -----------------------------
 * 监听路由变化
 * ----------------------------- */
watch(
  () => route.path,
  (path) => {
    updateActiveIndex(path)
  }
)

/* -----------------------------
 * 方法
 * ----------------------------- */
function updateActiveIndex(path) {
  activeIndex.value = path
}

function loginout() {
  router.push('/login')
  // 或：window.location.href = '/login'
}
</script>
<style lang="less" scoped>
.divHeader {
  position: relative;
  padding: 0 20px;
  height: 60px;
  width: 100%;
  background: #075cba;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: url(../assets/images/header/headbg.png) no-repeat center center;
  background-size: 100% 100%;

  .divLogoBox {
    color: white;
    background-size: auto 10px;
  }

  .menuDiv {
    display: flex;
    align-items: center;
    width: calc(100% - 450px);
    justify-content: center;

    li {
      height: 60px;
      background-color: transparent;
      display: flex;
      // flex-direction: column;
      vertical-align: middle;
      justify-items: center;
      align-items: center;
      font-size: 20px;

      .iconfont {
        margin: auto;
        line-height: 24px;
        margin-right: 6px;
        color: white;
        font-size: 20px;
      }

      span {
        margin: auto;
        line-height: 24px;
      }
    }

    ::v-deep(.el-menu .el-menu-item:hover ){
      outline: 0 !important;
      background: linear-gradient(180deg,
          #034489 0%,
          rgba(1, 114, 235, 0) 100%) !important;
    }

    ::v-deep(.el-menu .el-menu-item.is-active) {
      background: linear-gradient(180deg,
          #007bff 0%,
          rgba(1, 114, 235, 0) 100%) !important;
    }

    .el-submenu ::v-deep(.el-submenu__title:hover) {
      background: linear-gradient(180deg,
          #007bff 0%,
          rgba(1, 114, 235, 0) 100%) !important;
    }

    .el-menu--horizontal>.el-menu-item.is-active {
      border-bottom: none;
    }

    .el-menu.el-menu--horizontal {
      border: none;
    }
  }

  .rightBox {
    display: flex;
    align-items: center;

    .userHeaderImg {
      width: 40px;
      height: 40px;
      border-radius: 25px;
      border: 2px solid #fff;
      margin-right: 10px;
    }

    .userContent {
      .userName {
        font-size: 16px;
        color: white;
        text-align: left;
        margin-bottom: 2px;
      }

      .userStatus {
        font-size: 12px;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;

        .statusItem {
          color: white;
          margin-right: 5px;

          .circle {
            display: inline-block;
            margin-right: 4px;
            width: 10px;
            height: 10px;
            border-radius: 5px;
            background: greenyellow;
          }

          .circleRed {
            background: rgb(243, 57, 57);
          }
        }
      }
    }
  }
}
</style>
