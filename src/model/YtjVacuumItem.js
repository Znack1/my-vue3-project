import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 流量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-08 21:02:15
 * @input: no param
 * @out: no param
 */
export class YtjVacuumItem {
    constructor() {
        //  @ApiModelProperty("二号系统A泵后压力")
        this.vd272 = null;
        //  @ApiModelProperty("二号系统B泵后压力")
        this.vd284 = null;

        //  @ApiModelProperty("设备id")
        this.deviceId = null;

        //  @ApiModelProperty("设备名称")
        this.deviceName = null;

        //  @ApiModelProperty("设备id")
        this.id = null;
        //  @ApiModelProperty("时间")
        //@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        this.createTime = null;
        //  @ApiModelProperty("日期")
        // @JsonFormat(pattern = "yyyy-MM-dd")
        this.createDate = null;
    }


    static fromJson (jsonObject) {
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjVacuumItem();
        vacuumItem.vd272 = jsonObject.vd272;
        vacuumItem.vd284 = jsonObject.vd284;
        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName;
        vacuumItem.id = jsonObject.id;
        vacuumItem.createTime = jsonObject.createTime;
        vacuumItem.createDate = jsonObject.createDate;
        return vacuumItem;

    }

}


export class YtjVacuumItems extends CustomArray {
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
        return YtjVacuumItems.fromJsons(json);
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
        let vacuumItems = new YtjVacuumItems();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjVacuumItem.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjVacuumItemsFilter {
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

export const YtjVacuumItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd272", "aliasName": "二号系统A泵后压力", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd284", "aliasName": "二号系统B泵后压力", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}