import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 单次出胶量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-16 20:24:54
 * @input: no param
 * @out: no param
 */
export class SingleGelatinizationItem {
    constructor() {
        // @ApiModelProperty("设定比例 VD140")
        this.vd140 = null;

        // @ApiModelProperty("实际比例 VD208")
        this.vd208 = null;

        // @ApiModelProperty("设定流量 VD144")
        this.vd144 = null;

        // // @ApiModelProperty("瞬时流量 VD216")
        this.vd216 = null;

        // @ApiModelProperty("A齿轮泵后压力 VD68")
        this.vd68 = null;

        // @ApiModelProperty("B齿轮泵后压力 VD76")
        this.vd76 = null;

        // @ApiModelProperty("设定重量 VD220")
        this.vd220 = null;

        // @ApiModelProperty("A单周输出量 VD116")
        this.vd116 = null;

        // @ApiModelProperty("A最高转速 VD120")
        this.vd120 = null;

        // @ApiModelProperty("B单周输出量 VD124")
        this.vd124 = null;

        // @ApiModelProperty("B最高转速 VD192")
        this.vd192 = null;

        // @ApiModelProperty("A密度 VD188")
        this.vd188 = null;

        // @ApiModelProperty("B密度 VD128")
        this.vd128 = null;

        // @ApiModelProperty("A流量计系数 VD180")
        this.vd180 = null;

        // @ApiModelProperty("B流量计系数 VD184")
        this.vd184 = null;

        // @ApiModelProperty("单次A重量 VD256")
        this.vd256 = null;

        // @ApiModelProperty("单次B重量 VD260")
        this.vd260 = null;

        // @ApiModelProperty("单次总重量 VD264")
        this.vd264 = null;

        // @ApiModelProperty("定量A重量 VD268")
        this.vd268 = null;

        // @ApiModelProperty("定量B重量 VD272")
        this.vd272 = null;

        // @ApiModelProperty("定量总重量 VD276")
        this.vd276 = null;

        // @ApiModelProperty("比例测试A重量 VD280")
        this.vd280 = null;

        // @ApiModelProperty("比例测试B重量 VD284")
        this.vd284 = null;

        // @ApiModelProperty("比例测试总重量 VD288")
        this.vd288 = null;

        // @ApiModelProperty("A总量 VD344")
        this.vd344 = null;

        // @ApiModelProperty("B总量 VD348")
        this.vd348 = null;

        // @ApiModelProperty("出胶总量")
        this.cjzl = null;

        // @ApiModelProperty("A冲洗量 VD360")
        this.vd360 = null;

        // @ApiModelProperty("B冲洗量 VD372")
        this.vd372 = null;

        // @ApiModelProperty("设备id")
        this.deviceId = null;
        // @ApiModelProperty("设备id")
        this.id = null;
        // @ApiModelProperty("时间")
        this.createTime = null;
        // @ApiModelProperty("日期")
        this.createDate = null;
        // @ApiModelProperty("A单出进行中")
        this.m12 = null;
        // @ApiModelProperty("B单出进行中")
        this.m13 = null;
        // @ApiModelProperty("定量进行中")
        this.m14 = null;
        // @ApiModelProperty("比例测试进行中")
        this.m15 = null;
        // @ApiModelProperty("胶机工作中")
        this.m16 = null;
        // @ApiModelProperty("人脸通过")
        this.m77 = null;
        // @ApiModelProperty("管理员进入")
        this.m83 = null;

        //追加字段
        // @ApiModelProperty("时间")
        this.startTime = null;

        // @ApiModelProperty("时间")
        this.endTime = null;

        // @ApiModelProperty("A单次出胶量-启动")
        this.aTimeAmountUp = null;
        // @ApiModelProperty("A单次出胶量-停止")
        this.aTimeAmountDown = null;
        // @ApiModelProperty("B单次出胶量-启动")
        this.bTimeAmountUp = null;
        // @ApiModelProperty("B单次出胶量-停止")
        this.bTimeAmountDown = null;
        // @ApiModelProperty("单次输出总量-启动")
        this.abTimeAmountUp = null;
        // @ApiModelProperty("单次输出总量-停止")
        this.abTimeAmountDown = null;
        // @ApiModelProperty("A单次出胶量")
        this.oneAamount = null;

        // @ApiModelProperty("B单次出胶量")
        this.oneBamount = null;

        // @ApiModelProperty("单次出胶总量")
        this.oneTotalamount = null;
    }


    static fromJson (jsonObject) {
        let singleGelatinizationItem = null;
        if (!jsonObject) return;

        singleGelatinizationItem = new SingleGelatinizationItem();

        // @ApiModelProperty("设定比例 VD140")
        singleGelatinizationItem.vd140 = jsonObject.vd140;

        // @ApiModelProperty("实际比例 VD208")
        singleGelatinizationItem.vd208 = jsonObject.vd208;

        // @ApiModelProperty("设定流量 VD144")
        singleGelatinizationItem.vd144 = jsonObject.vd144;

        // // @ApiModelProperty("瞬时流量 VD216")
        singleGelatinizationItem.vd216 = jsonObject.vd216;

        // @ApiModelProperty("A齿轮泵后压力 VD68")
        singleGelatinizationItem.vd68 = jsonObject.vd68;

        // @ApiModelProperty("B齿轮泵后压力 VD76")
        singleGelatinizationItem.vd76 = jsonObject.vd76;

        // @ApiModelProperty("设定重量 VD220")
        singleGelatinizationItem.vd220 = jsonObject.vd220;

        // @ApiModelProperty("A单周输出量 VD116")
        singleGelatinizationItem.vd116 = jsonObject.vd116;

        // @ApiModelProperty("A最高转速 VD120")
        singleGelatinizationItem.vd120 = jsonObject.vd120;

        // @ApiModelProperty("B单周输出量 VD124")
        singleGelatinizationItem.vd124 = jsonObject.vd124;

        // @ApiModelProperty("B最高转速 VD192")
        singleGelatinizationItem.vd192 = jsonObject.vd192;

        // @ApiModelProperty("A密度 VD188")
        singleGelatinizationItem.vd188 = jsonObject.vd188;

        // @ApiModelProperty("B密度 VD128")
        singleGelatinizationItem.vd128 = jsonObject.vd128;

        // @ApiModelProperty("A流量计系数 VD180")
        singleGelatinizationItem.vd180 = jsonObject.vd180;

        // @ApiModelProperty("B流量计系数 VD184")
        singleGelatinizationItem.vd184 = jsonObject.vd184;

        // @ApiModelProperty("单次A重量 VD256")
        singleGelatinizationItem.vd256 = jsonObject.vd256;

        // @ApiModelProperty("单次B重量 VD260")
        singleGelatinizationItem.vd260 = jsonObject.vd260;

        // @ApiModelProperty("单次总重量 VD264")
        singleGelatinizationItem.vd264 = jsonObject.vd264;

        // @ApiModelProperty("定量A重量 VD268")
        singleGelatinizationItem.vd268 = jsonObject.vd268;

        // @ApiModelProperty("定量B重量 VD272")
        singleGelatinizationItem.vd272 = jsonObject.vd272;

        // @ApiModelProperty("定量总重量 VD276")
        singleGelatinizationItem.vd276 = jsonObject.vd276;

        // @ApiModelProperty("比例测试A重量 VD280")
        singleGelatinizationItem.vd280 = jsonObject.vd280;

        // @ApiModelProperty("比例测试B重量 VD284")
        singleGelatinizationItem.vd284 = jsonObject.vd284;

        // @ApiModelProperty("比例测试总重量 VD288")
        singleGelatinizationItem.vd288 = jsonObject.vd288;

        // @ApiModelProperty("A总量 VD344")
        singleGelatinizationItem.vd344 = jsonObject.vd344;

        // @ApiModelProperty("B总量 VD348")
        singleGelatinizationItem.vd348 = jsonObject.vd348;

        // @ApiModelProperty("出胶总量")
        singleGelatinizationItem.cjzl = jsonObject.cjzl;

        // @ApiModelProperty("A冲洗量 VD360")
        singleGelatinizationItem.vd360 = jsonObject.vd360;

        // @ApiModelProperty("B冲洗量 VD372")
        singleGelatinizationItem.vd372 = jsonObject.vd372;

        // @ApiModelProperty("设备id")
        singleGelatinizationItem.deviceId = jsonObject.deviceId;
        // @ApiModelProperty("设备id")
        singleGelatinizationItem.id = jsonObject.id;
        // @ApiModelProperty("时间")
        singleGelatinizationItem.createTime = jsonObject.createTime;
        // @ApiModelProperty("日期")
        singleGelatinizationItem.createDate = jsonObject.createDate;
        // @ApiModelProperty("A单出进行中")
        singleGelatinizationItem.m12 = jsonObject.m12;
        // @ApiModelProperty("B单出进行中")
        singleGelatinizationItem.m13 = jsonObject.m13;
        // @ApiModelProperty("定量进行中")
        singleGelatinizationItem.m14 = jsonObject.m14;
        // @ApiModelProperty("比例测试进行中")
        singleGelatinizationItem.m15 = jsonObject.m15;
        // @ApiModelProperty("胶机工作中")
        singleGelatinizationItem.m16 = jsonObject.m16;
        // @ApiModelProperty("人脸通过")
        singleGelatinizationItem.m77 = jsonObject.m77;
        // @ApiModelProperty("管理员进入")
        singleGelatinizationItem.m83 = jsonObject.m83;

        //追加字段
        // @ApiModelProperty("时间")
        singleGelatinizationItem.startTime = jsonObject.startTime;

        // @ApiModelProperty("时间")
        singleGelatinizationItem.endTime = jsonObject.endTime;

        // @ApiModelProperty("A单次出胶量-启动")
        singleGelatinizationItem.aTimeAmountUp = jsonObject.aTimeAmountUp;
        // @ApiModelProperty("A单次出胶量-停止")
        singleGelatinizationItem.aTimeAmountDown = jsonObject.aTimeAmountDown;
        // @ApiModelProperty("B单次出胶量-启动")
        singleGelatinizationItem.bTimeAmountUp = jsonObject.bTimeAmountUp;
        // @ApiModelProperty("B单次出胶量-停止")
        singleGelatinizationItem.bTimeAmountDown = jsonObject.bTimeAmountDown;
        // @ApiModelProperty("单次输出总量-启动")
        singleGelatinizationItem.abTimeAmountUp = jsonObject.abTimeAmountUp;
        // @ApiModelProperty("单次输出总量-停止")
        singleGelatinizationItem.abTimeAmountDown = jsonObject.abTimeAmountDown;
        // @ApiModelProperty("A单次出胶量")
        singleGelatinizationItem.oneAamount = jsonObject.oneAamount;

        // @ApiModelProperty("B单次出胶量")
        singleGelatinizationItem.oneBamount = jsonObject.oneBamount;

        // @ApiModelProperty("单次出胶总量")
        singleGelatinizationItem.oneTotalamount = jsonObject.oneTotalamount;

        return singleGelatinizationItem;

    }

}


export class SingleGelatinizationItems extends CustomArray {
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
                "paramAddr": Math.ceil(Math.random() * 200),
                "beginTime": "2022-12-02 23:11:14",
                "endTime": "2022-12-02 23:11:14"
            }
        ]
        return SingleGelatinizationItems.fromJsons(json);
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
        let singleGelatinizationItems = new SingleGelatinizationItems();
        if (!jsonObjects) return singleGelatinizationItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = SingleGelatinizationItem.fromJson(tempJsonObject);
            if (tempItem) {
                singleGelatinizationItems.push(tempItem);
            }
        }
        return singleGelatinizationItems;

    }
}

export class SingleGelatinizationItemsFilter {
    constructor() {
        //  @ApiModelProperty(name = "useId", value = "是否使用id筛选")
        this.useId = false;
        this.id = null;

        //  @ApiModelProperty(name = "useIds", value = "是否使用多个id筛选")
        this.useIds = false;
        this.ids = null;

        //  @ApiModelProperty("是否使用设备id")
        this.useDeviceId = false;
        //  @ApiModelProperty("设备id")
        this.deviceId = null;

        //  @ApiModelProperty("是否使用日期查询")
        this.useDate = false;
        //  @ApiModelProperty("开始日期")
        this.startDate = null;
        //  @ApiModelProperty("结束日期,默认今天")
        this.endDate = null;

        //  @ApiModelProperty(name = "usePagination", value = "是否分页")
        this.usePagination = false;
        //  @ApiModelProperty(name = "paginationStart", value = "开始条数")
        this.paginationStart = 1;
        //  @ApiModelProperty(name = "paginationCount", value = "每页条数")
        this.paginationCount = 10;
    }
}

export const SingleGelatinizationItemConfig = {
    baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备编码", "index": -1, "type": null, minWidth: 80, show: true },
        {
            "name": "oneAamount", "aliasName": "A组份单次出胶量", "index": -1, "type": null, minWidth: 80, show: true
        },
        { "name": "oneBamount", "aliasName": "B组份单次出胶量", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "oneTotalamount", "aliasName": "A+B单次出胶量", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "startTime", "aliasName": "启动时间", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "endTime", "aliasName": "停止时间", "index": -1, "type": null, minWidth: 80, show: true }],

}