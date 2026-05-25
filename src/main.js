/*
 * @Descripttion: 
 * @version: 
 * @Author: zkc
 * @Date: 2026-05-11 17:47:45
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-12 04:08:46
 */
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import router from './router'; // 引入路由配置文件
// 导入图标库
import "./assets/fonts/iconfont.css"
// 导入 rem设置
// import './utility/rem.js';
// 导入通用样式
import "./assets/css/style.css";

const app = createApp(App)
app.use(ElementPlus)
app.use(router) // 使用路由实例
app.mount('#app')
