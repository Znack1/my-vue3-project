import _ from 'lodash';
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 比例
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-31 23:57:26
 * @input: no param
 * @out: no param
 */
export class ProportionItem {
    constructor() {
      // @ApiModelProperty("设定比例 VD140")
       this.vd140 = null;
      // @ApiModelProperty("实际比例 VD208")
       this.vd208 = null;
      // @ApiModelProperty("设备id")
        this.deviceId = null;
      // @ApiModelProperty("设备id")
        this.id = null;
     // @ApiModelProperty("时间")
        //@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
        this.createTime = null;
      // @ApiModelProperty("日期")
       // @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
        this.createDate = null;
    }


    static fromJson (jsonObject) {
        let proportionItem = null;
        if (!jsonObject) return;

        proportionItem = new ProportionItem();
        proportionItem.vd140 = jsonObject.vd140;
        proportionItem.vd208 = jsonObject.vd208;
        proportionItem.deviceId = jsonObject.deviceId;
        proportionItem.id = jsonObject.id;
        proportionItem.createTime = jsonObject.createTime;
        proportionItem.createDate = jsonObject.createDate;
        return proportionItem;

    }

}


export class ProportionItems extends CustomArray {
    constructor() {
        super();
    }

    static mock(){
        let json = [
            
        ]
        return ProportionItems.fromJsons(json);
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
        let proportionItems = new ProportionItems();
        if (!jsonObjects) return proportionItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = ProportionItem.fromJson(tempJsonObject);
            if (tempItem) {
                proportionItems.push(tempItem);
            }
        }
        return proportionItems;

    }
}

export class ProportionItemsFilter {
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

export const ProportionItemConfig = {
        baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80,show:true },
        { "name": "vd140", "aliasName": "设定比例", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "vd208", "aliasName": "实际比例", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "deviceId", "aliasName": "设备id", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "createTime", "aliasName": "创建时间", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "createDate", "aliasName": "创建日期", "index": -1, "type": null, minWidth: 80, show: true }
        ],
    
    }