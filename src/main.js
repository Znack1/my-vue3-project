import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import vuescroll from 'vuescroll'
import router from './router'
import plugin from './utility/common/Bus';
// 导入图标库
import "./assets/fonts/iconfont.css"
// 导入 rem设置
// import './utility/rem.js';
// 导入通用样式
import "./assets/css/style.css";

const app = createApp(App)
app.use(ElementPlus)
app.use(plugin);
app.use(vuescroll)
app.use(router) // 使用路由实例
createApp(App).mount('#app')
