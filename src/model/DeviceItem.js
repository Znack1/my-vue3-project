/*
 * @Author: your name
 * @Date: 2021-12-24 15:24:15
 * @LastEditTime: 2023-01-02 03:28:18
 * @LastEditors: zkc
 * @Description: In User Settings Edit
 * @FilePath: /servicemanage/src/model/accessManager/DeviceItems.js
 */
import { ServiceUrlConfig } from '@/config/ServiceUrlConfigJs';

import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from '../utility/common/CustomArray';

export class DeviceItem {
    constructor() {
        this.id = null;
        this.name = null;		//设备名	pg_catalog	default	0	0	0	0
        this.code = null;		//设备编码	pg_catalog	default	0	0	0	0
        this.type = 'hmj';		//设备型号	pg_catalog	default	0	0	0	0
        this.macId = null;		//物理地址			0	0	0	0
        this.coordinate = null;		//坐标	pg_catalog	default	0	0	0	0
        this.belongId = null;		//所属id	pg_catalog	default	0	0	0	0
        this.creator = null;		//创建者id	pg_catalog	default	0	0	0	0
        this.createTime = null;		//创建时间			0	0	0	0
        this.shineng = null;		//使能	pg_catalog	default	0	0	0	0
        this.status = null;		//状态	pg_catalog	default	0	0	0	0
        this.firstLinkTime = null;		//首次连接时间			0	0	0	0
        this.lastLinkTime = null;		//上次连接时间			0	0	0	0
        this.firstLinkAddr = null;		//首次连接地址	pg_catalog	default	0	0	0	0
        this.lastLinkAddr = null;		//上次连接地址	pg_catalog	default	0	0	0	0
        this.sheng = null;		//省	pg_catalog	default	0	0	0	0
        this.suoshudi = null;		//所属地	pg_catalog	default	0	0	0	0
        this.address = null;		//地址详情	pg_catalog	default	0	0	0	0
        this.longitude = null;		//经度			0	0	0	0
        this.latitude = null;		//纬度			0	0	0	0
        this.installTime = null;		//安装时间			0	0	0	0
        this.installAddr = null;		//安装位置	pg_catalog	default	0	0	0	0
        this.purchaseUnit = null;		//购置单位	pg_catalog	default	0	0	0	0
        this.productStatus = null;		//产品状态	pg_catalog	default	0	0	0	0
        this.simInfo = null;		//SIM卡信息	pg_catalog	default	0	0	0	0
        this.remarks = null;		//备注	pg_catalog	default	0	0	0	0
    }

    // 保存数据
    edit (url, succeedCallback, errorCallback) {
        AxiosConfig.baseService
            .post(url, this)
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

    // 新增数据
    save (url, succeedCallback, errorCallback) {
        AxiosConfig.baseService
            .post(url, this)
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

    static fromJson (jsonObject) {
        let deviceItem = null;
        if (!jsonObject) return deviceItem;
        deviceItem = new DeviceItem();
        deviceItem.id = jsonObject.id;
        deviceItem.name = jsonObject.name;		//设备名	pg_catalog	default	0	0	0	0
        deviceItem.code = jsonObject.code;		//设备编码	pg_catalog	default	0	0	0	0
        deviceItem.type = jsonObject.type;		//设备型号	pg_catalog	default	0	0	0	0
        deviceItem.macId = jsonObject.macId;		//物理地址			0	0	0	0
        deviceItem.coordinate = jsonObject.coordinate;		//坐标	pg_catalog	default	0	0	0	0
        deviceItem.belongId = jsonObject.belongId;		//所属id	pg_catalog	default	0	0	0	0
        deviceItem.creator = jsonObject.creator;		//创建者id	pg_catalog	default	0	0	0	0
        deviceItem.createTime = jsonObject.createTime;		//创建时间			0	0	0	0
        deviceItem.shineng = jsonObject.shineng;		//使能	pg_catalog	default	0	0	0	0
        deviceItem.status = jsonObject.status;		//状态	pg_catalog	default	0	0	0	0
        deviceItem.firstLinkTime = jsonObject.firstLinkTime;		//首次连接时间			0	0	0	0
        deviceItem.lastLinkTime = jsonObject.lastLinkTime;		//上次连接时间			0	0	0	0
        deviceItem.firstLinkAddr = jsonObject.firstLinkAddr;		//首次连接地址	pg_catalog	default	0	0	0	0
        deviceItem.lastLinkAddr = jsonObject.lastLinkAddr;		//上次连接地址	pg_catalog	default	0	0	0	0
        deviceItem.sheng = jsonObject.sheng;		//省	pg_catalog	default	0	0	0	0
        deviceItem.suoshudi = jsonObject.suoshudi;		//所属地	pg_catalog	default	0	0	0	0
        deviceItem.address = jsonObject.address;		//地址详情	pg_catalog	default	0	0	0	0
        deviceItem.longitude = jsonObject.longitude;		//经度			0	0	0	0
        deviceItem.latitude = jsonObject.latitude;		//纬度			0	0	0	0
        deviceItem.installTime = jsonObject.installTime;		//安装时间			0	0	0	0
        deviceItem.installAddr = jsonObject.installAddr;		//安装位置	pg_catalog	default	0	0	0	0
        deviceItem.purchaseUnit = jsonObject.purchaseUnit;		//购置单位	pg_catalog	default	0	0	0	0
        deviceItem.productStatus = jsonObject.productstatus;		//产品状态	pg_catalog	default	0	0	0	0
        deviceItem.simInfo = jsonObject.simInfo;		//SIM卡信息	pg_catalog	default	0	0	0	0
        deviceItem.remarks = jsonObject.remarks;

        return deviceItem;
    }
}
export class DeviceItems extends CustomArray {
    constructor() {
        super();
    }
    static serverType () {
        var serverType = []
        AxiosConfig.serviceCatalogUrl
            .get(ServiceUrlConfig.service_type)
            .then(function (response) {
                var responseResult = null;
                if (response != null && response.data) {
                    responseResult = response.data.data.types.sertype;
                }
                serverType = responseResult;
            })

            .catch(function (error) {

            })
        return serverType
    }


    static mock () {
        let json = {
            "total": 18,
            "rows": [
            ],
            "code": 0,
            "msg": 0
        }
        let item = new DeviceItem();
        for(let key in item){
            item[key] = Math.ceil(Math.random() * 10)
        }
        json.rows.push(item);
        return json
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

  
    // 删除
    static deletemultiByIds (filter, url, succeedCallback, errorCallback) {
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
        let deviceItems = new DeviceItems();
        if (!jsonObjects) return deviceItems;
        let tempJsonItem = null;
        let tempdeviceItem = null;
        for (let tempIndex = 0; tempIndex < jsonObjects.length; tempIndex++) {
            tempJsonItem = jsonObjects[tempIndex];
            tempdeviceItem = DeviceItem.fromJson(tempJsonItem);
            deviceItems.push(tempdeviceItem);
        }
        return deviceItems;
    }
}


export class DeviceItemsFilter {
    constructor() {
        this.useId = false;
        this.id = null;

        this.useIds = false;
        this.ids = null;

        this.useType = false;
        this.type = null;

        this.useStatus = false;
        this.status = null;

        this.useBelongId = false;
        this.belongId = null;

        this.useSuoshudi = false;
        this.suoshudi = null;
        
        this.usePagination = false;
        this.paginationStart = 1;
        this.paginationCount = 10;
    }
}


export const DeviceItemConfig = {
    device_hmj:'hmj', // 合模机
    device_ytj:'ytj', // 一体机
    deviceTypeLabels:[
        { "name": "所有", "value": "all" },
        { "name": "hmj", "value": "hmj" },
        { "name": "ytj", "value": "ytj" },
    ],
    status_running:'running',
    status_stop:'stop',
    status_alarm:"alarm",
    deviceStatusLables: [
        { "name": "所有", "value": "all" },
        { "name": "运行中", "value": "running" },
        { "name": "停止运行", "value": "stop" },
        { "name": "急警", "value": "alarm" }
    ],
    baseHeader: [
        // { "name": "id", "aliasName": "序号", "index": -1, "type": null, minWidth: 80, width: 80 },
        { "name": "name", "aliasName": "设备名", "index": -1, "type": null, minWidth: 80 },
        { "name": "code", "aliasName": "设备编码", "index": -1, "type": null, minWidth: 80 },
        { "name": "type", "aliasName": "设备型号", "index": -1, "type": null, minWidth: 80 },
        { "name": "macId", "aliasName": "物理地址", "index": -1, "type": null, minWidth: 80 },
        { "name": "status", "aliasName": "状态", "index": -1, "type": null, minWidth: 80 },
        { "name": "lastLinkTime", "aliasName": "上次连接时间", "index": -1, "type": null, minWidth: 80 },
        { "name": "suoshudi", "aliasName": "所属地", "index": -1, "type": null, minWidth: 80 }
    ],
    advancedHeader:[
        { "name": "name", "aliasName": "设备名", "index": -1, "type": null, minWidth: 100 },
        { "name": "code", "aliasName": "设备编码", "index": -1, "type": null, minWidth: 120 },
        { "name": "type", "aliasName": "设备型号", "index": -1, "type": null, minWidth: 120 },
        { "name": "macId", "aliasName": "物理地址", "index": -1, "type": null, minWidth: 120 },
        { "name": "coordinate", "aliasName": "坐标", "index": -1, "type": null, minWidth: 150 },
        { "name": "shineng", "aliasName": "使能", "index": -1, "type": null, minWidth: 60 },
        { "name": "firstLinkTime", "aliasName": "首次连接时间", "index": -1, "type": null, minWidth: 150 },
        { "name": "lastLinkTime", "aliasName": "上次连接时间", "index": -1, "type": null, minWidth: 150 },
        { "name": "sheng", "aliasName": "省", "index": -1, "type": null, minWidth: 80 },
        { "name": "status", "aliasName": "状态", "index": -1, "type": null, minWidth: 60 },
        { "name": "suoshudi", "aliasName": "所属地", "index": -1, "type": null, minWidth: 120 },
        { "name": "address", "aliasName": "地址详情", "index": -1, "type": null, minWidth: 150 },
        { "name": "installTime", "aliasName": "安装时间", "index": -1, "type": null, minWidth: 150 },
        { "name": "installAddr", "aliasName": "安装位置", "index": -1, "type": null, minWidth: 150 },
        { "name": "purchaseUnit", "aliasName": "购置单位", "index": -1, "type": null, minWidth: 150 },
        { "name": "productStatus", "aliasName": "产品状态", "index": -1, "type": null, minWidth: 150 },
        { "name": "simInfo", "aliasName": "SIM卡信息", "index": -1, "type": null, minWidth: 120 },
        { "name": "remarks", "aliasName": "备注", "index": -1, "type": null }
    ]   
}
