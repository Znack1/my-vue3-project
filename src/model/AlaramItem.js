import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-11 21:17:03
 * @input: no param
 * @out: no param
 */
export class AlaramItem {
    constructor() {
        // @ApiModelProperty("定量出胶按钮 I24")
        this.i24 = null;

        // @ApiModelProperty("比例测试按钮 I25")
        this.i25 = null;

        // @ApiModelProperty("停止按钮 I26")
        this.i26 = null;

        // @ApiModelProperty("A单出按钮 I27")
        this.i27 = null;

        // @ApiModelProperty("B单出按钮 I30")
        this.i30 = null;

        // @ApiModelProperty("复位按钮 I31")
        this.i31 = null;

        // @ApiModelProperty("屏定量启 M05")
        this.m05 = null;

        // @ApiModelProperty("屏比例测试启  M06")
        this.m06 = null;

        // @ApiModelProperty("屏停止 M11")
        this.m11 = null;

        // @ApiModelProperty("屏A单出（冲洗）M90")
        this.m90 = null;

        // @ApiModelProperty("屏B单出（冲洗）M91")
        this.m91 = null;

        // @ApiModelProperty("比例错误")
        this.m100 = null;
        // @ApiModelProperty("A流量计无信号")
        this.m101 = null;
        // @ApiModelProperty("B流量计无信号")
        this.m102 = null;
        // @ApiModelProperty("气源压力低")
        this.m103 = null;
        // @ApiModelProperty("A齿轮泵前压力低")
        this.m104 = null;
        // @ApiModelProperty("B齿轮泵前压力低")
        this.m105 = null;
        // @ApiModelProperty("A出胶压力高")
        this.m106 = null;
        // @ApiModelProperty("B出胶压力高")
        this.m107 = null;
        // @ApiModelProperty("1#A胶缺料")
        this.m112 = null;
        // @ApiModelProperty("B胶缺料")
        this.m113 = null;
        // @ApiModelProperty("1#A螺杆泵变频故障")
        this.m114 = null;
        // @ApiModelProperty("B胶螺杆泵变频故障")
        this.m115 = null;
        // @ApiModelProperty("B胶螺杆泵变频故障")
        this.m116 = null;
        this.m117 = null;
        this.m121 = null;
        this.m122 = null;
        this.m123 = null;
        this.m124 = null;
        this.m126 = null;
        this.m127 = null;
        this.m132 = null;
        this.m133 = null;
        this.message = null;

        // @ApiModelProperty("设备id")
        this.deviceId = null;

        // @ApiModelProperty("设备名称")
        this.deviceName = null;

        // @ApiModelProperty("设备id")
        this.id = null;
        // @ApiModelProperty("时间")
        // @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
        this.createTime = null;
        // @ApiModelProperty("日期")
        // @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
        this.createDate = null;
    }


    static fromJson (jsonObject) {
        let alaramItem = null;
        if (!jsonObject) return;

        alaramItem = new AlaramItem();
        alaramItem.i24 = jsonObject.i24;

        alaramItem.i25 = jsonObject.i25;

        alaramItem.i26 = jsonObject.i26;

        alaramItem.i27 = jsonObject.i27;

        alaramItem.i30 = jsonObject.i30;

        alaramItem.i31 = jsonObject.i31;

        alaramItem.m05 = jsonObject.m05;

        alaramItem.m06 = jsonObject.m06;

        alaramItem.m11 = jsonObject.m11;

        alaramItem.m90 = jsonObject.m90;

        alaramItem.m91 = jsonObject.m91;

        alaramItem.m100 = jsonObject.m100;
        alaramItem.m101 = jsonObject.m101;
        alaramItem.m102 = jsonObject.m102;
        alaramItem.m103 = jsonObject.m103;
        alaramItem.m104 = jsonObject.m104;
        alaramItem.m105 = jsonObject.m105;
        alaramItem.m106 = jsonObject.m106;
        alaramItem.m107 = jsonObject.m107;
        alaramItem.m112 = jsonObject.m112;
        alaramItem.m113 = jsonObject.m113;
        alaramItem.m114 = jsonObject.m114;
        alaramItem.m115 = jsonObject.m115;
        alaramItem.m116 = jsonObject.m116;
        alaramItem.m117 = jsonObject.m117;
        alaramItem.m121 = jsonObject.m121;
        alaramItem.m122 = jsonObject.m122;
        alaramItem.m123 = jsonObject.m123;
        alaramItem.m124 = jsonObject.m124;
        alaramItem.m126 = jsonObject.m126;
        alaramItem.m127 = jsonObject.m127;
        alaramItem.m132 = jsonObject.m132;
        alaramItem.m133 = jsonObject.m133;
        alaramItem.message = jsonObject.message;

        alaramItem.deviceId = jsonObject.deviceId;
        alaramItem.deviceName = jsonObject.deviceName;
        alaramItem.id = jsonObject.id;
        alaramItem.createTime = jsonObject.createTime;
        alaramItem.createDate = jsonObject.createDate;
        return alaramItem;

    }

}


export class AlaramItems extends CustomArray {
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
        return AlaramItems.fromJsons(json);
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
        let alaramItems = new AlaramItems();
        if (!jsonObjects) return alaramItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = AlaramItem.fromJson(tempJsonObject);
            if (tempItem) {
                alaramItems.push(tempItem);
            }
        }
        return alaramItems;

    }
}

export class AlaramItemsFilter {
    constructor() {
        // // @ApiModelProperty(name = "useId", value = "是否使用id筛选")
        this.useId = false;
        this.id = null;

        // // @ApiModelProperty(name = "useIds", value = "是否使用多个id筛选")
        this.useIds = false;
        this.ids = null;

        // // @ApiModelProperty("是否使用设备id")
        this.useDeviceId = false;
        // // @ApiModelProperty("设备id")
        this.deviceId = null;

        // // @ApiModelProperty("是否使用日期查询")
        this.useDate = false;
        // // @ApiModelProperty("开始日期")
        this.startDate = null;
        // // @ApiModelProperty("结束日期,默认今天")
        this.endDate = null;

        // // @ApiModelProperty(name = "usePagination", value = "是否分页")
        this.usePagination = false;
        // // @ApiModelProperty(name = "paginationStart", value = "开始条数")
        this.paginationStart = 1;
        // // @ApiModelProperty(name = "paginationCount", value = "每页条数")
        this.paginationCount = 10;
    }
}

export const AlaramItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceName", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备编码", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "createTime", "aliasName": "时间", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "message", "aliasName": "参数名称", "index": -1, "type": null, minWidth: 80, show: true },
        
    ],

}