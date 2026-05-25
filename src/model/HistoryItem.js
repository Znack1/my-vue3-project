/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-12-06 09:53:47
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-01 05:28:35
 * @input: no param
 * @out: no param
 */
import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from '../utility/common/CustomArray';

export class HistoryItem {
    constructor() {
        
        this.id = null;
        this.occurrenceTime = null;
        this.occurrenceHour = null;
        this.desc = null;
    }

    static fromJson (jsonObject) {
        let historyItem = null;
        if (!jsonObject) return historyItem;

        historyItem = new HistoryItem();
        historyItem.id = jsonObject.id;
        historyItem.occurrenceTime = jsonObject.occurrenceTime;
        historyItem.occurrenceHour = jsonObject.occurrenceHour;
        historyItem.desc = jsonObject.desc;
        return historyItem;
    }
}
export class HistoryItems extends CustomArray {
    constructor() {
        super();
    }
    static selectByFilter (url, filter, succeedCallback, errorCallback) {
        AxiosConfig.serviceCatalogUrl
            .post(url, filter)
            .then(function (response) {
                var responseResult = null;
                if (response != null && response.data) {
                    responseResult = response.data;
                }
                if (succeedCallback) {
                    succeedCallback(responseResult);
                }
            })

            .catch(function (error) {
                if (errorCallback) {
                    errorCallback(error);
                }
            });
    }
    

    static fromJsons (jsonObjects) {
        let slarmItems = new HistoryItems();
        if (!jsonObjects) return slarmItems;

        let tempJsonItem = null;
        let tempServiceItem = null;
        for (let tempIndex = 0; tempIndex < jsonObjects.length; tempIndex++) {
            tempJsonItem = jsonObjects[tempIndex];
            //   console.log(LogsTableItem.fromJson(tempJsonItem))
            tempServiceItem = HistoryItem.fromJson(tempJsonItem);
            slarmItems.push(tempServiceItem);
        }
        return slarmItems;
    }
    static DateTransition (chinaStandard) {
        var date = new Date(chinaStandard);
        var y = date.getFullYear();
        var m = date.getMonth() + 1;
        m = m < 10 ? ('0' + m) : m;
        var d = date.getDate();
        d = d < 10 ? ('0' + d) : d;
        var h = date.getHours();
        var minute = date.getMinutes();
        minute = minute < 10 ? ('0' + minute) : minute;
        let time = y + '-' + m + '-' + d + ' ' + h + ':' + minute;
        return time
    }
}


export class HistoryItemsFilter {
    constructor() {
        this.paginationStart = 1;
        this.paginationCount = 10;
    }
}