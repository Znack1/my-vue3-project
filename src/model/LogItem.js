import _ from 'lodash';
import { CustomArray } from "../utility/common/CustomArray"
/*
 * @Descripttion: 流量
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-04 01:21:36
 * @input: no param
 * @out: no param
 */
export class LogItem {
    constructor() {
        this.name = null;
        this.code = true;
        this.type = null;
        this.id = null;
        this.paramAddr = null;
        this.runTime = null;
        this.status = null;
        this.ip = null;
        this.macId = null;
    }


    static fromJson (jsonObject) {
        let logItem = null;
        if (!jsonObject) return;

        logItem = new LogItem();
        logItem.name = jsonObject.name;
        logItem.code = jsonObject.code;
        logItem.type = jsonObject.type;
        logItem.id = jsonObject.id;
        logItem.paramAddr = jsonObject.paramAddr;
        logItem.runTime = jsonObject.runTime;
        logItem.status = jsonObject.status
        logItem.ip = jsonObject.ip;
        logItem.macId = jsonObject.macId
        return logItem;

    }

}


export class LogItems extends CustomArray {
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
                "type":"M03-IOT20102",
                "runTime":"2022-12-02 23:11:14",
                "status":"stop",
                "ip":"127.0.0.1",
                "macId":"MAC1E230D2DFFDG234"
            }
        ]
        return LogItems.fromJsons(json);
    }

    static fromJsons (jsonObjects) {
        let logItems = new LogItems();
        if (!jsonObjects) return logItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = LogItem.fromJson(tempJsonObject);
            if (tempItem) {
                logItems.push(tempItem);
            }
        }
        return logItems;

    }
}

export class LogItemsFilter {
    constructor(){
        this.useName = false;
        this.name = null;
        this.useCode = false;
        this.code = null;
        this.paginationStart = 1;
        this.paginationCount = 10;
    }
}

export const LogItemConfig = {
        baseHeader: [
        { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80,show:true },
        { "name": "name", "aliasName": "设备名称", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "code", "aliasName": "设备编码", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "type", "aliasName": "设备型号", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "paramAddr", "aliasName": "客户设备", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "status", "aliasName": "状态", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "runTime", "aliasName": "运行/停止时间", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "ip", "aliasName": "IP地址", "index": -1, "type": null, minWidth: 80, show: true },
        { "name": "macId", "aliasName": "设备地址", "index": -1, "type": null, minWidth: 80, show: true }
        ],
    
    }