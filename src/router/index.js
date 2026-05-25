/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-01-06 11:15:31
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-12 23:45:43
 * @input: no param
 * @out: no param
 */
import { createRouter, createWebHistory } from 'vue-router';
import Cookies from 'js-cookie'
import { CustomUser } from '../model/CustomUser'
import UCLogin from '../views/UCLogin.vue'
import UCHome from '../views/UCHome.vue'
import { STORAGE_KEYS } from '@/constants/storageKeys';
// import UCDeviceManage from '../views/UCDeviceManage.vue'
// import UCLogs from '../views/UCLogs.vue'
// import UCUsers from '../views/UCUsers.vue'

const routes = [
  {
    path: '/',
    redirect: '/home', //必须有配置这个路径，否则转发无效
},{
  //主界面
  path: '/home',
  name: 'UCHome',
  component: UCHome,
  
}, {
  //主界面
  path: '/login',
  name: 'UCLogin',
  component: UCLogin,
  meta: { showHeader: false }
}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

/* ---------------- 白名单 ---------------- */
const whiteList = ['/login']

/* ---------------- 全局前置守卫 ---------------- */
router.beforeEach((to, from, next) => {
  debugger
  // 1️⃣ 从 cookie / session 中取登录态
  const token =
    Cookies.get(STORAGE_KEYS.USERNAME) ||
    Cookies.get(STORAGE_KEYS.PASSWORD)

  // 2️⃣ 已登录
  if (token) {
    if (to.path === '/login') {
      next('/home')
    } else {
      next()
    }
  }
  // 3️⃣ 未登录
  else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next('/login')
    }
  }
})


export default router;