import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 单词定量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-12 23:24:24
 * @input: no param
 * @out: no param
 */
export class YtjDcdl {
    constructor() {
       // @ApiModelProperty("主键id")
        this.id = null;
       // @ApiModelProperty("1#单次定量A VD280")
        this.vd548 = null;

       // @ApiModelProperty("1#单次定量B VD284")
        this.vd552 = null;

        // @ApiModelProperty("1#单次定量总 VD288")
        this.vd556 = null;

       // @ApiModelProperty("2#单次定量A VD280")
        this.vd612 = null;

        // @ApiModelProperty("2#单次定量B VD284")
        this.vd616 = null;

        // // @ApiModelProperty("2#单次定量总 VD288")
        this.vd620 = null;

        // // @ApiModelProperty("1#单次定量进行中")
        this.m41 = null;

        // // @ApiModelProperty("2#单次定量进行中")
        this.M61 = null;


        // // @ApiModelProperty("设备id")
        this.deviceId = null;
        this.deviceName = null;
        // // @ApiModelProperty("时间")
        // // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.createTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.startTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.endTime = null;

        // @ApiModelProperty("单次定量A-启动")
        this.aamountUp = null;
        // @ApiModelProperty("单次定量A-停止")
        this.aamountDown = null;


        // @ApiModelProperty("单次定量B-启动")
        this.bamountUp = null;
        // @ApiModelProperty("单次定量B-停止")
        this.bamountDown = null;

        // @ApiModelProperty("单次定量A+B-启动")
        this.abAmountUp = null;
        // @ApiModelProperty("单次定量A+B-停止")
        this.abAmountDown = null;

        // @ApiModelProperty("单次定量A")
        this.oneAAmount = null;

        // @ApiModelProperty("单次定量B")
        this.oneBAmount = null;

        // @ApiModelProperty("单次单次定量A+B")
        this.oneTotalAmount = null;
    }


    static fromJson (jsonObject) {
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjDcdl();
        // @ApiModelProperty("主键id")
        vacuumItem.id = jsonObject.id;
        // @ApiModelProperty("1#单次定量A VD280")
        vacuumItem.vd548 = jsonObject.vd548;

        // @ApiModelProperty("1#单次定量B VD284")
        vacuumItem.vd552 = jsonObject.vd552;

        // @ApiModelProperty("1#单次定量总 VD288")
        vacuumItem.vd556 = jsonObject.vd556;

        // @ApiModelProperty("2#单次定量A VD280")
        vacuumItem.vd612 = jsonObject.vd612;

        // @ApiModelProperty("2#单次定量B VD284")
        vacuumItem.vd616 = jsonObject.vd616;

        // // @ApiModelProperty("2#单次定量总 VD288")
        vacuumItem.vd620 = jsonObject.vd620;

        // // @ApiModelProperty("1#单次定量进行中")
        vacuumItem.m41 = jsonObject.m41;

        // // @ApiModelProperty("2#单次定量进行中")
        vacuumItem.M61 = jsonObject.M61;


        // // @ApiModelProperty("设备id")
        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName
        // // @ApiModelProperty("时间")
        // // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.createTime = jsonObject.createTime;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.startTime = jsonObject.startTime;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.endTime = jsonObject.endTime;

        // @ApiModelProperty("单次定量A-启动")
        vacuumItem.aamountUp = jsonObject.aamountUp;
        // @ApiModelProperty("单次定量A-停止")
        vacuumItem.aamountDown = jsonObject.aamountDown;


        // @ApiModelProperty("单次定量B-启动")
        vacuumItem.bamountUp = jsonObject.bamountUp;
        // @ApiModelProperty("单次定量B-停止")
        vacuumItem.bamountDown = jsonObject.bamountDown;

        // @ApiModelProperty("单次定量A+B-启动")
        vacuumItem.abAmountUp = jsonObject.abAmountUp;
        // @ApiModelProperty("单次定量A+B-停止")
        vacuumItem.abAmountDown = jsonObject.abAmountDown;

        // @ApiModelProperty("单次定量A")
        vacuumItem.oneAAmount = jsonObject.oneAAmount;

        // @ApiModelProperty("单次定量B")
        vacuumItem.oneBAmount = jsonObject.oneBAmount;

        // @ApiModelProperty("单次单次定量A+B")
        vacuumItem.oneTotalAmount = jsonObject.oneTotalAmount;
        return vacuumItem;

    }

}


export class YtjDcdls extends CustomArray {
    constructor() {
        super();
    }

    static mock () {
        let json = [
            {
                "name": "13号粘接胶机",
                "code": "04-IOT202107-0153",
                "paramName": "开始出胶",
                "id": "9261732",
                "paramAddr": "200",
                "beginTime": "2022-12-02 23:11:14",
                "endTime": "2022-12-02 23:11:14"
            }
        ]
        return YtjDcdls.fromJsons(json);
    }

    // 查询
    static selectByFilter (filter, url, succeedCallback, errorCallback) {
        AxiosConfig.baseService
            .post(url, filter)
            .then((response) => {
                var responseResult = null;
                if (response != null) {
                    responseResult = response.data;
                }
                if (succeedCallback) {
                    succeedCallback(responseResult);
                }
            }).catch(function (error) {

                if (errorCallback) {
                    errorCallback(error);
                }
            });
    }

    static fromJsons (jsonObjects) {
        let vacuumItems = new YtjDcdls();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjDcdl.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjDcdlsFilter {
    constructor() {
        this.useId = false;
        this.id = null;

        this.useIds = false;
        this.ids = null;

        this.useDeviceId = false;
        this.deviceId = null;

        this.useDate = false;
        this.startDate = null;
        this.endDate = null;

        this.usePagination = false;
        this.paginationStart = 1;
        this.paginationCount = 10;
    }
}

export const YtjDcdlConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "aamountUp", "aliasName": "单次定量A-启动", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "aamountDown", "aliasName": "单次定量A-停止", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "bamountUp", "aliasName": "单次定量B-启动", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "bamountDown", "aliasName": "单次定量B-停止", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "abAmountUp", "aliasName": "单次定量A+B-启动", "index": -1, "type": null, minWidth: 160, show: true },
        { "name": "abAmountDown", "aliasName": "单次定量A+B-停止", "index": -1, "type": null, minWidth: 160, show: true },
        { "name": "oneAAmount", "aliasName": "单次定量A", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "oneBAmount", "aliasName": "单次定量B", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "oneTotalAmount", "aliasName": "单次定量A+B", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "startTime", "aliasName": "开始时间", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "endTime", "aliasName": "结束时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}