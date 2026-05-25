import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 流量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-08 12:00:50
 * @input: no param
 * @out: no param
 */
export class YtjFlowItem {
    constructor() {
       //  @ApiModelProperty("1#A流量")
        this.vd1124 = null;
       //  @ApiModelProperty("1#B流量")
        this.vd1128 = null;
       //  @ApiModelProperty("1#总流量")
        this.vd544 = null;
       //  @ApiModelProperty("2#A流量")
        this.vd1260 = null;
       //  @ApiModelProperty("2#B流量")
        this.vd1264 = null;
       //  @ApiModelProperty("2#总流量")
        this.vd604 = null;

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
        let flowItem = null;
        if (!jsonObject) return;

        flowItem = new YtjFlowItem();
        //  @ApiModelProperty("1#A流量")
        flowItem.vd1124 = jsonObject.vd1124;
        //  @ApiModelProperty("1#B流量")
        flowItem.vd1128 = jsonObject.vd1128;
        //  @ApiModelProperty("1#总流量")
        flowItem.vd544 = jsonObject.vd544;
        //  @ApiModelProperty("2#A流量")
        flowItem.vd1260 = jsonObject.vd1260;
        //  @ApiModelProperty("2#B流量")
        flowItem.vd1264 = jsonObject.vd1264;
        //  @ApiModelProperty("2#总流量")
        flowItem.vd604 = jsonObject.vd604;
        //  @ApiModelProperty("设备id")
        flowItem.deviceId = jsonObject.vd604;
        //  @ApiModelProperty("设备名称")
        flowItem.deviceName = jsonObject.deviceName;

        //  @ApiModelProperty("设备id")
        flowItem.id = jsonObject.id;
        //  @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
        flowItem.createTime = jsonObject.createTime;
        //  @ApiModelProperty("日期")
        // @JsonFormat(pattern = "yyyy-MM-dd")
        flowItem.createDate = jsonObject.createDate;
        return flowItem;

    }

}


export class YtjFlowItems extends CustomArray {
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
        return YtjFlowItems.fromJsons(json);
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
        let flowItems = new YtjFlowItems();
        if (!jsonObjects) return flowItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = YtjFlowItem.fromJson(tempJsonObject);
            if (tempItem) {
                flowItems.push(tempItem);
            }
        }
        return flowItems;

    }
}

export class YtjFlowItemsFilter {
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

export const YtjFlowItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "vd1124", "aliasName": "1#A流量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1128", "aliasName": "1#B流量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd544", "aliasName": "1#总流量", "index": -1, "type": null, minWidth: 150, show: true },
        { "name": "vd1260", "aliasName": "2#A流量", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "vd1264", "aliasName": "2#B流量", "index": -1, "type": null, minWidth: 200, show: true },
        { "name": "vd604", "aliasName": "2#总流量", "index": -1, "type": null, minWidth: 200, show: true }, 
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 200, show: true }, 
    ],

}