import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 单词定量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-14 02:11:47
 * @input: no param
 * @out: no param
 */
export class YtjDcgzl {
    constructor() {
        // @ApiModelProperty("主键id")
        this.id = null;

        // @ApiModelProperty("1#单次灌注量A VD576")
        this.vd576 = null;

        // @ApiModelProperty("1#单次灌注量B VD580")
        this.vd580 = null;

        // @ApiModelProperty("1#单次灌注量总 vd584")
        this.vd584 = null;

        // @ApiModelProperty("2#单次灌注量A VD640")
        this.vd640 = null;

        // @ApiModelProperty("2#单次灌注量B VD644")
        this.vd644 = null;

        // @ApiModelProperty("2#单次灌注量总 vd648")
        this.vd648 = null;

        // @ApiModelProperty("1#单次灌注量进行中")
        this.m46 = null;

        // @ApiModelProperty("2#单次灌注量进行中")
        this.M66 = null;


        // @ApiModelProperty("设备id")
        this.deviceId = null;
        this.deviceName = null;
        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.createTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.startTime = null;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.endTime = null;

        // @ApiModelProperty("单次灌注量A-启动")
        this.aamountUp = null;
        // @ApiModelProperty("单次灌注量A-停止")
        this.aamountDown = null;


        // @ApiModelProperty("单次灌注量B-启动")
        this.bamountUp = null;
        // @ApiModelProperty("单次灌注量B-停止")
        this.bamountDown = null;

        // @ApiModelProperty("单次灌注量A+B-启动")
        this.abAmountUp = null;
        // @ApiModelProperty("单次灌注量A+B-停止")
        this.abAmountDown = null;

        // @ApiModelProperty("单次灌注量A")
        this.oneAAmount = null;

        // @ApiModelProperty("单次灌注量B")
        this.oneBAmount = null;

        // @ApiModelProperty("单次单次灌注量A+B")
        this.oneTotalAmount = null;
    }


    static fromJson (jsonObject) {
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjDcgzl();
        // // @ApiModelProperty("主键id")
        // @ApiModelProperty("主键id")
        vacuumItem.id = jsonObject.id;

        // @ApiModelProperty("1#单次灌注量A VD576")
        vacuumItem.vd576 = jsonObject.vd576;

        // @ApiModelProperty("1#单次灌注量B VD580")
        vacuumItem.vd580 = jsonObject.vd580;

        // @ApiModelProperty("1#单次灌注量总 vd584")
        vacuumItem.vd584 = jsonObject.vd584;

        // @ApiModelProperty("2#单次灌注量A VD640")
        vacuumItem.vd640 = jsonObject.vd640;

        // @ApiModelProperty("2#单次灌注量B VD644")
        vacuumItem.vd644 = jsonObject.vd644;

        // @ApiModelProperty("2#单次灌注量总 vd648")
        vacuumItem.vd648 = jsonObject.vd648;

        // @ApiModelProperty("1#单次灌注量进行中")
        vacuumItem.m46 = jsonObject.m46;

        // @ApiModelProperty("2#单次灌注量进行中")
        vacuumItem.M66 = jsonObject.M66;


        // @ApiModelProperty("设备id")
        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName
        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.createTime = jsonObject.createTime;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.startTime = jsonObject.startTime;

        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        vacuumItem.endTime = jsonObject.endTime;

        // @ApiModelProperty("单次灌注量A-启动")
        vacuumItem.aamountUp = jsonObject.aamountUp;
        // @ApiModelProperty("单次灌注量A-停止")
        vacuumItem.aamountDown = jsonObject.aamountDown;


        // @ApiModelProperty("单次灌注量B-启动")
        vacuumItem.bamountUp = jsonObject.bamountUp;
        // @ApiModelProperty("单次灌注量B-停止")
        vacuumItem.bamountDown = jsonObject.bamountDown;

        // @ApiModelProperty("单次灌注量A+B-启动")
        vacuumItem.abAmountUp = jsonObject.abAmountUp;
        // @ApiModelProperty("单次灌注量A+B-停止")
        vacuumItem.abAmountDown = jsonObject.abAmountDown;

        // @ApiModelProperty("单次灌注量A")
        vacuumItem.oneAAmount = jsonObject.oneAAmount;

        // @ApiModelProperty("单次灌注量B")
        vacuumItem.oneBAmount = jsonObject.oneBAmount;

        // @ApiModelProperty("单次单次灌注量A+B")
        vacuumItem.oneTotalAmount = jsonObject.oneTotalAmount;
        return vacuumItem;

    }

}


export class YtjDcgzls extends CustomArray {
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
        return YtjDcgzls.fromJsons(json);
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
        let vacuumItems = new YtjDcgzls();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjDcgzl.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjDcgzlsFilter {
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

export const YtjDcgzlConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "aamountUp", "aliasName": "单次灌注量A-启动", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "aamountDown", "aliasName": "单次灌注量A-停止", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "bamountUp", "aliasName": "单次灌注量B-启动", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "bamountDown", "aliasName": "单次灌注量B-停止", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "abAmountUp", "aliasName": "单次灌注量A+B-启动", "index": -1, "type": null, minWidth: 160, show: true },
        { "name": "abAmountDown", "aliasName": "单次灌注量A+B-停止", "index": -1, "type": null, minWidth: 160, show: true },
        { "name": "oneAAmount", "aliasName": "单次灌注量A", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "oneBAmount", "aliasName": "单次灌注量B", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "oneTotalAmount", "aliasName": "单次灌注量A+B", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "startTime", "aliasName": "开始时间", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "endTime", "aliasName": "结束时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}