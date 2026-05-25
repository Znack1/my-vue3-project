/*
 * @Description: In User Settings Edit
 * @Author: your name
 * @Date: 2019-07-17 15:07:49
 * @LastEditTime: 2023-01-01 18:34:58
 * @LastEditors: zkc
 */
import axios from 'axios';
import { ServiceUrlConfig } from './ServiceUrlConfigJs.js'




let AxiosConfig = {

    baseService: null,
    publicJson:null,
    fmanager:null,
  


    config(timeout) {

        if (!timeout) {
            timeout = 60000;
        }

        let base_public_url = window.BASE_CONFIG.base_public_url;

        AxiosConfig.baseService = axios.create({
            baseURL: base_public_url,
            // timeout: timeout
        });

        // 用户管理系统
        let base_public_user = window.BASE_CONFIG.base_public_user;

        AxiosConfig.fmanager = axios.create({
            baseURL: base_public_user,
            // timeout: timeout
        });
       
        // 本地配置文件
        let path = process.env.NODE_ENV == 'development' ? '' : '/wlwyhtml/'
        let public_json_url = path + "/json/";
        
        AxiosConfig.publicJson = axios.create({
            baseURL:public_json_url,
            // timeout:timeout
        })

     
    }

}

export default AxiosConfig;