import AxiosConfig from '../config/AxiosConfigJs';
import { FieldItems } from './FieldItemJs.js';
import { CustomArray } from "../utility/common/CustomArray"
import { GuidUtility } from "../utility/common/GuidUtility"

export class TabsItem {
    constructor() {
        this.title = null;
        this.id = GuidUtility.getGuid();
        this.showFields = new FieldItems();
    }

    static fromJson (jsonObject) {
        let tabsItem = null;
        if (!jsonObject) return tabsItem;
        tabsItem = new TabsItem();
        tabsItem.title = jsonObject.title;
        tabsItem.id = jsonObject.id;
        tabsItem.showFields = FieldItems.fromJsons(jsonObject.showFields);
        return tabsItem;
    }
}

export class TabsItems extends CustomArray {
    constructor() {
        super();
    }

    static mock () {
        let json = [
            {
                id: '1', name: 'DLG元数据', value: '1', componentName: 'UCDLGForm', items: [
                ], showFields: [
                    { "name": "data_num", "aliasName": "数据量", "index": -1, "type": null },
                    { "name": "pro_dw", "aliasName": "生产单位", "index": -1, "type": null },
                    { "name": "fra_num", "aliasName": "图幅号", "index": -1, "type": null },
                    { "name": "ofra_num", "aliasName": "旧图幅号", "index": -1, "type": null },
                    { "name": "name", "aliasName": "图名", "index": -1, "type": null },
                    { "name": "scale_fm", "aliasName": "比例尺分母", "index": -1, "type": null },
                    { "name": "coor_system", "aliasName": "坐标系", "index": -1, "type": null },
                    { "name": "ele_system", "aliasName": "高程基准", "index": -1, "type": null },
                    { "name": "contour", "aliasName": "等高距", "index": -1, "type": null },
                    { "name": "terrain_type", "aliasName": "地形类别", "index": -1, "type": null },
                    { "name": "band_num", "aliasName": "带号", "index": -1, "type": null },
                    { "name": "gd_date", "aliasName": "归档时间", "index": -1, "type": null },
                    { "name": "pro_date", "aliasName": "生产日期", "index": -1, "type": null },
                    { "name": "f_date", "aliasName": "航摄日期", "index": -1, "type": null },
                    { "name": "dh_date", "aliasName": "调绘时间", "index": -1, "type": null },
                    { "name": "input_peo", "aliasName": "入库人", "index": -1, "type": null },
                    { "name": "input_date", "aliasName": "入库时间", "index": -1, "type": null },
                    { "name": "datasize", "aliasName": "数据大小", "index": -1, "type": null },
                    { "name": "datasize_unit", "aliasName": "数据大小单位", "index": -1, "type": null },
                    { "name": "mbwj_dir", "aliasName": "目标文件目录", "index": -1, "type": null },
                    { "name": "surveyor", "aliasName": "测量员", "index": -1, "type": null },
                    { "name": "sur_date", "aliasName": "测量时间", "index": -1, "type": null },
                    { "name": "remark", "aliasName": "备注", "index": -1, "type": null }


                ]
            }, {
                id: '2', name: 'DOM元数据', value: '2', items: [], showFields: [

                    { "name": "data_num", "aliasName": "数据量", "index": -1, "type": null },
                    { "name": "pro_dw", "aliasName": "生产单位", "index": -1, "type": null },
                    { "name": "resolution", "aliasName": "影像分辨率", "index": -1, "type": null },
                    { "name": "ele_system", "aliasName": "高程基准", "index": -1, "type": null },
                    { "name": "fra_num", "aliasName": "图幅号", "index": -1, "type": null },
                    { "name": "name", "aliasName": "图名", "index": -1, "type": null },
                    { "name": "scale_fm", "aliasName": "比例尺分母", "index": -1, "type": null },
                    { "name": "coor_system", "aliasName": "坐标系", "index": -1, "type": null },
                    { "name": "ofra_num", "aliasName": "旧图幅号", "index": -1, "type": null },
                    { "name": "sur_area", "aliasName": "测区", "index": -1, "type": null },
                    { "name": "gd_date", "aliasName": "归档时间", "index": -1, "type": null },
                    { "name": "f_date", "aliasName": "航摄日期", "index": -1, "type": null },
                    { "name": "pro_date", "aliasName": "生产日期", "index": -1, "type": null },
                    { "name": "input_peo", "aliasName": "入库人", "index": -1, "type": null },
                    { "name": "input_date", "aliasName": "入库时间", "index": -1, "type": null },
                    { "name": "mbwj_dir", "aliasName": "目标文件目录", "index": -1, "type": null }

                ],

            }]
        return TabsItems.fromJsons(json);
    }

    static fromJsons (jsonObjects) {
        let tabsItems = new TabsItems();
        if (!jsonObjects) return tabsItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = TabsItem.fromJson(tempJsonObject);
            if (tempItem) {
                tabsItems.push(tempItem);
            }
        }
        return tabsItems;
    }

    static baseInfoDetails (filter, url, succeedCallback, errorCallback) {
        AxiosConfig.sysBasicSystem
            .get(url, { params: filter })
            .then((response) => {
                var responseResult = null;
                if (response != null && response.data) {
                    if (response.data) {
                        responseResult = response.data;
                    }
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
}
