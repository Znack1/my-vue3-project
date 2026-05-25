import _ from 'lodash';
import { CustomArray  } from "../utility/common/CustomArray"
/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2020-12-01 17:17:56
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-02 21:17:41
 * @input: no param
 * @out: no param
 */
export class FieldItem {
    constructor() {
        this.name = null;
        this.aliasName = true;
        this.index = null;
        this.id = null;
        this.type = null;
    }


    static fromJson (jsonObject) {
        let fieldItem = null;
        if (!jsonObject) return;

        fieldItem = new FieldItem();
        fieldItem.name = jsonObject.name;
        fieldItem.aliasName = jsonObject.aliasName;
        fieldItem.index = jsonObject.index;
        fieldItem.id = jsonObject.id;
        fieldItem.type = jsonObject.type;
        return fieldItem;

    }

}


export class FieldItems extends CustomArray {
    constructor() {
        super();
    }



    static fromJsons (jsonObjects) {
        let fieldItems = new FieldItems();
        if (!jsonObjects) return fieldItems;

        let tempJsonObject = null;
        let tempItem = null;
        for (let jsonIndex = 0; jsonIndex < jsonObjects.length; jsonIndex++) {
            tempJsonObject = jsonObjects[jsonIndex];
            tempItem = FieldItem.fromJson(tempJsonObject);
            if (tempItem) {
                fieldItems.push(tempItem);
            }
        }
        return fieldItems;

    }
}