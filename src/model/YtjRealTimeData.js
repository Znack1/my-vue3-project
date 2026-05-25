/*
 * @Descripttion: 合模机svg参数模型
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-12-06 09:53:47
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-15 00:17:07
 * @input: no param
 * @out: no param
 */

import AxiosConfig from "../config/AxiosConfigJs";

export class YtjRealTimeData {
    constructor() {
       this.q93 = null;
    this.q12 = null;
    this.q05 = null;
    this.q95 = null;
    this.q06 = null;
    this.i05 = null;
    this.q13 = null;
    this.q17 = null;
    this.q07 = null;
    this.i07 = null;
    this.q20 = null;
    this.q10 = null;
    this.i11 = null;
    this.q15 = null;
    this.q11 = null;
    this.i13 = null;
    this.q22 = null;
    this.vd284 = null;
    this.vd240 = null;
    this.vd1128 = null;
    this.vd248 = null;
    this.vd1264 = null;
    this.vd272 = null;
    this.vd228 = null;
    this.vd1124 = null;
    this.vd232 = null;
    this.vd1260 = null;
    this.vd372 = null;
    this.vd468 = null;
    this.vd536 = null;
    this.vd600 = null;
       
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
        let ytjRealTimeData = null;
        if (!jsonObject) return ytjRealTimeData;

        ytjRealTimeData = new YtjRealTimeData();
        ytjRealTimeData.q93 = jsonObject.q93;
        ytjRealTimeData.q12 = jsonObject.q12;
        ytjRealTimeData.q05 = jsonObject.q05;
        ytjRealTimeData.q95 = jsonObject.q95;
        ytjRealTimeData.q06 = jsonObject.q06;
        ytjRealTimeData.i05 = jsonObject.i05;
        ytjRealTimeData.q13 = jsonObject.q13;
        ytjRealTimeData.q17 = jsonObject.q17;
        ytjRealTimeData.q07 = jsonObject.q07;
        ytjRealTimeData.i07 = jsonObject.i07;
        ytjRealTimeData.q20 = jsonObject.q20;
        ytjRealTimeData.q10 = jsonObject.q10;
        ytjRealTimeData.i11 = jsonObject.i11;
        ytjRealTimeData.q15 = jsonObject.q15;
        ytjRealTimeData.q11 = jsonObject.q11;
        ytjRealTimeData.i13 = jsonObject.i13;
        ytjRealTimeData.q22 = jsonObject.q22;
        ytjRealTimeData.vd284 = jsonObject.vd284;
        ytjRealTimeData.vd240 = jsonObject.vd240;
        ytjRealTimeData.vd1128 = jsonObject.vd1128;
        ytjRealTimeData.vd248 = jsonObject.vd248;
        ytjRealTimeData.vd1264 = jsonObject.vd1264;
        ytjRealTimeData.vd272 = jsonObject.vd272;
        ytjRealTimeData.vd228 = jsonObject.vd228;
        ytjRealTimeData.vd1124 = jsonObject.vd1124;
        ytjRealTimeData.vd232 = jsonObject.vd232;
        ytjRealTimeData.vd1260 = jsonObject.vd1260;
        ytjRealTimeData.vd372 = jsonObject.vd372;
        ytjRealTimeData.vd468 = jsonObject.vd468;
        ytjRealTimeData.vd536 = jsonObject.vd536;
        ytjRealTimeData.vd600 = jsonObject.vd600;
        return ytjRealTimeData;
    }
}
