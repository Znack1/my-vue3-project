/*
 * @Description: In User Settings Edit
 * @Author: your name
 * @Date: 2019-07-17 15:07:49
 * @LastEditTime: 2026-05-12 02:14:37
 * @LastEditors: zkc
 */

import AxiosConfig from "./AxiosConfigJs.js";
import { ServiceUrlConfig } from "./ServiceUrlConfigJs";
export class SystemConfig {
  constructor() {
    // 滚动条配置
  }

  // //初始化
  init() {
    //初始化axios配置
    AxiosConfig.config();

    // let urlConfigInstance = ServiceUrlConfig.getInstance();
    // urlConfigInstance.token = SystemConfig.token;
    // urlConfigInstance.envType = SystemConfig.deployEnvType;
    // urlConfigInstance.init();
    SystemConfig.bodyWidth = document.body.offsetWidth;

  }


  static getInstance() {
    if (!SystemConfig._instance) {
      SystemConfig._instance = new SystemConfig();
    }

    return SystemConfig._instance;
  }


}
SystemConfig._instance = null;

//网页宽度
SystemConfig.bodyWidth = '';

//网页高度
SystemConfig.bodyWidth = '';

