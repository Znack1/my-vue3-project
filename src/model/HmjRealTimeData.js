/*
 * @Descripttion: 合模机svg参数模型
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-12-06 09:53:47
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-15 00:01:09
 * @input: no param
 * @out: no param
 */

import AxiosConfig from "../config/AxiosConfigJs";

export class HmjRealTimeData {
    constructor() {
        // @ApiModelProperty("实际比例")
        this.vd208 = null;

        // @ApiModelProperty("设定比例")
        this.vd140 = null;

        // @ApiModelProperty("设定重量")
        this.vd220 = null;

        // @ApiModelProperty("设定流量")
        this.vd144 = null;

        // @ApiModelProperty("单次重量A")
        this.vd256 = null;

        // @ApiModelProperty("单次重量B")
        this.vd260 = null;

        // @ApiModelProperty("单次重量总和")
        this.vd264 = null;

        // @ApiModelProperty("定量总量A")
        this.vd268 = null;

        // @ApiModelProperty("定量总量B")
        this.vd272 = null;

        // @ApiModelProperty("定量总量")
        this.vd276 = null;

        // @ApiModelProperty("比例测试A")
        this.vd280 = null;

        // @ApiModelProperty("比例测试B")
        this.vd284 = null;

        // @ApiModelProperty("比例测试总")
        this.vd288 = null;

        // @ApiModelProperty("A组出胶压力")
        this.vd68 = null;

        // @ApiModelProperty("B组出胶压力")
        this.vd76 = null;

        // @ApiModelProperty("A泵单周输出量")
        this.vd116 = null;

        // @ApiModelProperty("A泵满频最高转数")
        this.vd120 = null;

        // @ApiModelProperty("B泵单周输出量")
        this.vd124 = null;

        // @ApiModelProperty("B泵满频最高转数")
        this.vd192 = null;

        // @ApiModelProperty("A组分修正系数")
        this.vd188 = null;

        // @ApiModelProperty("B组分修正系数")
        this.vd128 = null;

        // @ApiModelProperty("A组分流量计系数")
        this.vd180 = null;

        // @ApiModelProperty("A组分累计重量")
        this.vd344 = null;

        // @ApiModelProperty("B组分流量计系数")
        this.vd184 = null;

        // @ApiModelProperty("B组分累计重量")
        this.vd348 = null;
       
    }


    static selectById(filter,url,succeedCallback,errorCallback){
        AxiosConfig.baseService
            .post(url, filter)
            .then(function (response) {
                var responseResult = null;
                if (response != null && response.data) {
                    responseResult = response.data;
                }
                if (succeedCallback) {
                    succeedCallback(responseResult);
                }
            })

            .catch(function (error) {
                if (errorCallback) {
                    errorCallback(error);
                }
            });
    }

    static fromJson (jsonObject) {
        let hmjRealTimeData = null;
        if (!jsonObject) return hmjRealTimeData;

        hmjRealTimeData = new HmjRealTimeData();
        // @ApiModelProperty("实际比例")
        hmjRealTimeData.vd208 = jsonObject.vd208;

        // @ApiModelProperty("设定比例")
        hmjRealTimeData.vd140 = jsonObject.vd140;

        // @ApiModelProperty("设定重量")
        hmjRealTimeData.vd220 = jsonObject.vd220;

        // @ApiModelProperty("设定流量")
        hmjRealTimeData.vd144 = jsonObject.vd144;

        // @ApiModelProperty("单次重量A")
        hmjRealTimeData.vd256 = jsonObject.vd256;

        // @ApiModelProperty("单次重量B")
        hmjRealTimeData.vd260 = jsonObject.vd260;

        // @ApiModelProperty("单次重量总和")
        hmjRealTimeData.vd264 = jsonObject.vd264;

        // @ApiModelProperty("定量总量A")
        hmjRealTimeData.vd268 = jsonObject.vd268;

        // @ApiModelProperty("定量总量B")
        hmjRealTimeData.vd272 = jsonObject.vd272;

        // @ApiModelProperty("定量总量")
        hmjRealTimeData.vd276 = jsonObject.vd276;

        // @ApiModelProperty("比例测试A")
        hmjRealTimeData.vd280 = jsonObject.vd280;

        // @ApiModelProperty("比例测试B")
        hmjRealTimeData.vd284 = jsonObject.vd284;

        // @ApiModelProperty("比例测试总")
        hmjRealTimeData.vd288 = jsonObject.vd288;

        // @ApiModelProperty("A组出胶压力")
        hmjRealTimeData.vd68 = jsonObject.vd68;

        // @ApiModelProperty("B组出胶压力")
        hmjRealTimeData.vd76 = jsonObject.vd76;

        // @ApiModelProperty("A泵单周输出量")
        hmjRealTimeData.vd116 = jsonObject.vd116;

        // @ApiModelProperty("A泵满频最高转数")
        hmjRealTimeData.vd120 = jsonObject.vd120;

        // @ApiModelProperty("B泵单周输出量")
        hmjRealTimeData.vd124 = jsonObject.vd124;

        // @ApiModelProperty("B泵满频最高转数")
        hmjRealTimeData.vd192 = jsonObject.vd192;

        // @ApiModelProperty("A组分修正系数")
        hmjRealTimeData.vd188 = jsonObject.vd188;

        // @ApiModelProperty("B组分修正系数")
        hmjRealTimeData.vd128 = jsonObject.vd128;

        // @ApiModelProperty("A组分流量计系数")
        hmjRealTimeData.vd180 = jsonObject.vd180;

        // @ApiModelProperty("A组分累计重量")
        hmjRealTimeData.vd344 = jsonObject.vd344;

        // @ApiModelProperty("B组分流量计系数")
        hmjRealTimeData.vd184 = jsonObject.vd184;

        // @ApiModelProperty("B组分累计重量")
        hmjRealTimeData.vd348 = jsonObject.vd348;
        return hmjRealTimeData;
    }
}
