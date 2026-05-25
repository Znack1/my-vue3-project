import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 单词定量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-14 02:29:07
 * @input: no param
 * @out: no param
 */
export class YtjScale {
    constructor() {
        // @ApiModelProperty("1#设定比例")
        this.vd372 = null;

        // @ApiModelProperty("1#实际比例")
        this.vd536 = null;

        // @ApiModelProperty("2#设定比例")
        this.vd468 = null;

        // @ApiModelProperty("2#实际比例")
        this.vd600 = null;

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
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjScale();
        vacuumItem.vd372 = jsonObject.vd372;
        vacuumItem.vd536 = jsonObject.vd536;
        vacuumItem.vd468 = jsonObject.vd468;
        vacuumItem.vd600 = jsonObject.vd600;
        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName;
        vacuumItem.id = jsonObject.id;
        vacuumItem.createTime = jsonObject.createTime;
        vacuumItem.createDate = jsonObject.createDate;
        return vacuumItem;

    }

}


export class YtjScales extends CustomArray {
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
        return YtjScales.fromJsons(json);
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
        let vacuumItems = new YtjScales();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjScale.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjScalesFilter {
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

export const YtjScaleConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd372", "aliasName": "1#设定比例", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd536", "aliasName": "1#实际比例", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd468", "aliasName": "2#设定比例", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd600", "aliasName": "2#实际比例", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}