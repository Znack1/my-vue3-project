import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 流量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-08 10:41:17
 * @input: no param
 * @out: no param
 */
export class YtjPressureItem {
    constructor() {
        // @ApiModelProperty("一号系统A泵后压力")
        this.vd228 = null;
        // @ApiModelProperty("一号系统B泵后压力")
        this.vd240 = null;
        // @ApiModelProperty("二号系统A泵后压力")
        this.vd232 = null;
        // @ApiModelProperty("二号系统B泵后压力")
        this.vd248 = null;

        // @ApiModelProperty("设备id")
        this.deviceId = null;

        // @ApiModelProperty("设备名称")
        this.deviceName = null;

        // @ApiModelProperty("设备id")
        this.id = null;
        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.createTime = null;
        // @ApiModelProperty("日期")
        // @JsonFormat(pattern = "yyyy-MM-dd")
        this.createDate = null;
    }


    static fromJson (jsonObject) {
        let pressureItem = null;
        if (!jsonObject) return;

        pressureItem = new YtjPressureItem();
        pressureItem.id = jsonObject.id;
        pressureItem.vd228 = jsonObject.vd228;
        pressureItem.vd240 = jsonObject.vd240;
        pressureItem.vd232 = jsonObject.vd232;
        pressureItem.vd248 = jsonObject.vd248;
        pressureItem.deviceId = jsonObject.deviceId;
        pressureItem.deviceName = jsonObject.deviceName;
        pressureItem.createTime = jsonObject.createTime;
        pressureItem.createDate = jsonObject.createDate;
        return pressureItem;

    }

}


export class YtjPressureItems extends CustomArray {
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
        return YtjPressureItems.fromJsons(json);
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
        let pressureItems = new YtjPressureItems();
        if (!jsonObjects) return pressureItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjPressureItem.fromJson(tempJsonObject);
            if (tempItem) {
                pressureItems.push(tempItem);
            }
        }
        return pressureItems;

    }
}

export class YtjPressureItemsFilter {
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

export const YtjPressureItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd228", "aliasName": "一号系统A泵后压力", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd240", "aliasName": "一号系统B泵后压力", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd232", "aliasName": "二号系统A泵后压力", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "vd248", "aliasName": "二号系统B泵后压力", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}