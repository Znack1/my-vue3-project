/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-01-06 11:15:31
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-11 22:17:40
 * @input: no param
 * @out: no param
 */
import Vue from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
// import UCLogin from '../views/UCLogin.vue'
// import UCHome from '../views/UCHome.vue'
// import UCDeviceManage from '../views/UCDeviceManage.vue'
// import UCLogs from '../views/UCLogs.vue'
// import UCUsers from '../views/UCUsers.vue'

require('dotenv').config();
const baseUrl = process.env.base_url;
// 管理页面资源注册

  const routes =  [
//     {
//       path: '/',
//       redirect: '/home', //必须有配置这个路径，否则转发无效
//   }, {
//       //主界面
//       path: '/login',
//       name: 'UCLogin',
//       component: UCLogin
//   }, {
//       //主界面
//       path: '/home',
//       name: 'UCHome',
//       component: UCHome
//   }, {
//       //设备管理
//       path: '/deviceManage',
//       name: 'deviceManage',
//       component: UCDeviceManage
//   }, {
//       //设备日志
//       path: '/logs',
//       name: 'logs',
//       component: UCLogs
//   }, {
//       //用户管理
//       path: '/usermanager',
//       name: 'usermanager',
//       component: UCUsers
//   }
  ]
  const router = createRouter({
    history: createWebHistory(process.env.base_url),
    routes
  })
export default router;