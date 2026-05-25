import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 出胶总量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-14 23:43:49
 * @input: no param
 * @out: no param
 */
export class YtjCjzl {
    constructor() {
       //  @ApiModelProperty("1#系统A胶总量")
        this.vd1492 = null;

       //  @ApiModelProperty("2#系统A胶总量")
        this.vd1500 = null;

       //  @ApiModelProperty("A胶总量")
        this.vd732 = null;

       //  @ApiModelProperty("1#系统B胶总量")
        this.vd1512 = null;

       //  @ApiModelProperty("2#系统B胶总量")
        this.vd1520 = null;

       //  @ApiModelProperty("B胶总量")
        this.vd736 = null;

       //  @ApiModelProperty("A+B胶总量")
        this.vdAandB = null;

       //  @ApiModelProperty("设备id")
        this.deviceId = null;

       //  @ApiModelProperty("设备名称")
        this.deviceName = null;

       //  @ApiModelProperty("设备id")
       this.id = null;
       //  @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
       this.createTime = null;
       //  @ApiModelProperty("日期")
       // @JsonFormat(pattern = "yyyy-MM-dd")
       this.createDate = null;
    }


    static fromJson (jsonObject) {
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjCjzl();
        vacuumItem.vd1492 = jsonObject.vd1492;
        vacuumItem.vd1500 = jsonObject.vd1500;
        vacuumItem.vd732 = jsonObject.vd732;
        vacuumItem.vd1512 = jsonObject.vd1512;
        vacuumItem.vd1520 = jsonObject.vd1520;
        vacuumItem.vd736 = jsonObject.vd736;
        vacuumItem.vdAandB = jsonObject.vdAandB;
        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName;
        vacuumItem.id = jsonObject.id;
        vacuumItem.createTime = jsonObject.createTime;
        vacuumItem.createDate = jsonObject.createDate;
        return vacuumItem;

    }

}


export class YtjCjzls extends CustomArray {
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
        return YtjCjzls.fromJsons(json);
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
        let vacuumItems = new YtjCjzls();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjCjzl.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjCjzlsFilter {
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

export const YtjCjzlConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1492", "aliasName": "1#系统A胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1500", "aliasName": "2#系统A胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd732", "aliasName": "A胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1512", "aliasName": "1#系统B胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1520", "aliasName": "2#系统B胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd736", "aliasName": "B胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vdAandB", "aliasName": "A+B胶总量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}