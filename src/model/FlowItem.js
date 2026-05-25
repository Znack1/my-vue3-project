import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 流量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-02 02:56:11
 * @input: no param
 * @out: no param
 */
export class FlowItem {
    constructor() {
        // @ApiModelProperty("比例测试A重量 VD280")
        this.vd280 = null;

        // @ApiModelProperty("比例测试B重量 VD284")
        this.vd284 = null;

        // @ApiModelProperty("比例测试总重量 VD288")
        this.vd288 = null;

        // @ApiModelProperty("比例测试进行中")
        this.m15 = null;

        // @ApiModelProperty("设备id")
        this.deviceId = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
        this.createTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
        this.startTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
        this.endTime = null;

        // @ApiModelProperty("比例测试A重量-启动")
        this.aTimeWeightUp = null;
        // @ApiModelProperty("比例测试A重量-停止")
        this.aTimeWeightDown = null;


        // @ApiModelProperty("比例测试B重量-启动")
        this.bTimeWeightUp = null;
        // @ApiModelProperty("比例测试B重量-停止")
        this.bTimeWeightDown = null;

        // @ApiModelProperty("比例测试A+B重量-启动")
        this.abTimeWeightUp = null;
        // @ApiModelProperty("比例测试A+B重量-停止")
        this.abTimeWeightDown = null;

        // @ApiModelProperty("比例测试A重量")
        this.oneAWeight = null;

        // @ApiModelProperty("比例测试B重量")
        this.oneBWeight = null;

        // @ApiModelProperty("单次比例测试A+B重量")
        this.oneTotalWeight = null;

        this.id = null;
    }


    static fromJson (jsonObject) {
        let flowItem = null;
        if (!jsonObject) return;

        flowItem = new FlowItem();
        flowItem.id = jsonObject.id;
        flowItem.vd280 = jsonObject.vd280;
        flowItem.vd284 = jsonObject.vd284;
        flowItem.vd288 = jsonObject.vd288;
        flowItem.m15 = jsonObject.m15;
        flowItem.deviceId = jsonObject.deviceId;
        flowItem.createTime = jsonObject.createTime;

        flowItem.startTime = jsonObject.startTime;

        flowItem.endTime = jsonObject.endTime;

        flowItem.aTimeWeightUp = jsonObject.atimeWeightUp;
        flowItem.aTimeWeightDown = jsonObject.atimeWeightDown;

        flowItem.bTimeWeightUp = jsonObject.btimeWeightUp;
        flowItem.bTimeWeightDown = jsonObject.btimeWeightDown;

        flowItem.abTimeWeightUp = jsonObject.abTimeWeightUp;
        flowItem.abTimeWeightDown = jsonObject.abTimeWeightDown;

        flowItem.oneAWeight = jsonObject.oneAWeight;

        flowItem.oneBWeight = jsonObject.oneBWeight;
        flowItem.oneTotalWeight = jsonObject.oneTotalWeight;
        return flowItem;

    }

}


export class FlowItems extends CustomArray {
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
        return FlowItems.fromJsons(json);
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
        let flowItems = new FlowItems();
        if (!jsonObjects) return flowItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = FlowItem.fromJson(tempJsonObject);
            if (tempItem) {
                flowItems.push(tempItem);
            }
        }
        return flowItems;

    }
}

export class FlowItemsFilter {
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

export const FlowItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        // { "name": "vd280", "aliasName": "比例测试A重量", "index": -1, "type": null, minWidth: 150, show: true },
        // { "name": "vd284", "aliasName": "比例测试B重量", "index": -1, "type": null, minWidth: 150, show: true },
        // { "name": "vd288", "aliasName": "比例测试总重量", "index": -1, "type": null, minWidth: 150, show: true },
        // { "name": "m15", "aliasName": "比例测试进行中", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "startTime", "aliasName": "开始时间", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "endTime", "aliasName": "结束时间", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "aTimeWeightUp", "aliasName": "比例测试A重量-启动", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "aTimeWeightDown", "aliasName": "比例测试A重量-停止", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "bTimeWeightUp", "aliasName": "比例测试B重量-启动", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "bTimeWeightDown", "aliasName": "比例测试B重量-停止", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "abTimeWeightUp", "aliasName": "比例测试A+B重量-启动", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "abTimeWeightDown", "aliasName": "比例测试A+B重量-停止", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "oneAWeight", "aliasName": "比例测试A重量", "index": -1, "type": null, minWidth: 150, show: true }, 
        { "name": "oneBWeight", "aliasName": "比例测试B重量", "index": -1, "type": null, minWidth: 150, show: true }, 
        { "name": "oneTotalWeight", "aliasName": "单次比例测试A+B重量", "index": -1, "type": null, minWidth: 220, show: true }
    ],

}