import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 出胶量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-02 02:53:24
 * @input: no param
 * @out: no param
 */
export class GelatinizationItem {
    constructor() {
      this.id = null;
    //  @ApiModelProperty("最大出胶总量")
    this.maxCjzl = null;
    //  @ApiModelProperty("最小出胶总量")
    this.minCjzl = null;
    //  @ApiModelProperty("一天出胶量")
    this.oneDayCjzl = null;
    //  @ApiModelProperty("设备id")
    this.deviceId;
    //  @ApiModelProperty("日期")
    // @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    this.createDate = null;
    }


    static fromJson (jsonObject) {
        let gelatinizationItem = null;
        if (!jsonObject) return;

        gelatinizationItem = new GelatinizationItem();
        gelatinizationItem.id = jsonObject.id;
        //  @ApiModelProperty("最大出胶总量")
        gelatinizationItem.maxCjzl = jsonObject.maxCjzl;
        //  @ApiModelProperty("最小出胶总量")
        gelatinizationItem.minCjzl = jsonObject.minCjzl;
        //  @ApiModelProperty("一天出胶量")
        gelatinizationItem.oneDayCjzl = jsonObject.oneDayCjzl;
        //  @ApiModelProperty("设备id")
        gelatinizationItem.deviceId = jsonObject.deviceId;
        //  @ApiModelProperty("日期")
        // @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
        gelatinizationItem.createDate = jsonObject.createDate;
        return gelatinizationItem;

    }

}


export class GelatinizationItems extends CustomArray {
    constructor() {
        super();
    }

    static mock(){
        let json = [
            {
                "name":"13号粘接胶机",
                "code":"04-IOT202107-0153",
                "paramName":"开始出胶",
                "id":"9261732",
                "paramAddr":"200",
                "beginTime":"2022-12-02 23:11:14",
                "endTime":"2022-12-02 23:11:14"
            }
        ]
        return GelatinizationItems.fromJsons(json);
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
        let gelatinizationItems = new GelatinizationItems();
        if (!jsonObjects) return gelatinizationItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = GelatinizationItem.fromJson(tempJsonObject);
            if (tempItem) {
                gelatinizationItems.push(tempItem);
            }
        }
        return gelatinizationItems;

    }
}

export class GelatinizationItemsFilter {
    constructor(){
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

export const GelatinizationItemConfig = {
        baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80,show:true },
        { "name": "deviceId", "aliasName": "设备序号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "maxCjzl", "aliasName": "最大出胶总量", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "minCjzl", "aliasName": "最小出胶总量", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "oneDayCjzl", "aliasName": "一天出胶量", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "createDate", "aliasName": "时间", "index": -1, "type": null, minWidth: 80, show: true }
        ],
    
    }