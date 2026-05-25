import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 出胶总量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-30 23:26:35
 * @input: no param
 * @out: no param
 */
export class YtjDccxl {
    constructor() {
        // @ApiModelProperty("1#A单出（冲洗）量")
        this.vd748 = null;

        // @ApiModelProperty("2#A单出（冲洗）量")
        this.vd764 = null;

        // @ApiModelProperty("1#B单出（冲洗）量")
        this.vd756 = null;

        // @ApiModelProperty("2#B单出（冲洗）量")
        this.vd772 = null;

        this.vd748764=null;  //A
        this.vd756772=null; // B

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


    static fromJson(jsonObject) {
        let vacuumItem = null;
        if (!jsonObject) return;

        vacuumItem = new YtjDccxl();
        vacuumItem.vd748 = jsonObject.vd748;

        vacuumItem.vd764 = jsonObject.vd764;
        vacuumItem.vd756 = jsonObject.vd756;
        vacuumItem.vd772 = jsonObject.vd772;
        vacuumItem.vd748764=jsonObject.vd748764;  //A
        vacuumItem.vd756772=jsonObject.vd756772; // B

        vacuumItem.deviceId = jsonObject.deviceId;
        vacuumItem.deviceName = jsonObject.deviceName;
        vacuumItem.id = jsonObject.id;
        vacuumItem.createTime = jsonObject.createTime;
        vacuumItem.createDate = jsonObject.createDate;
        return vacuumItem;

    }

}


export class YtjDccxls extends CustomArray {
    constructor() {
        super();
    }



    // 查询
    static selectByFilter(filter, url, succeedCallback, errorCallback) {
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

    static fromJsons(jsonObjects) {
        let vacuumItems = new YtjDccxls();
        if (!jsonObjects) return vacuumItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjDccxl.fromJson(tempJsonObject);
            if (tempItem) {
                vacuumItems.push(tempItem);
            }
        }
        return vacuumItems;

    }
}

export class YtjDccxlsFilter {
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

export const YtjDccxlConfig = {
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