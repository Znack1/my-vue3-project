import AxiosConfig from '../config/AxiosConfigJs';
import { CustomArray } from '../utility/common/CustomArray.js';

export class MenuItem {
    constructor() {
        this.name = null;
        this.macroId = null;
        this.count = null;
        this.iconClass = "icon-sort-full";
        this.type = null;
        this.code = null;
        this.jsonUrl = null;
    }

    static fromJson (jsonObject) {
        let menuItem = null;

        if (!jsonObject) return menuItem;

        menuItem = new MenuItem();
        menuItem.name = jsonObject.name;
        menuItem.macroId = jsonObject.macroId;
        menuItem.count = jsonObject.count;
        menuItem.code = jsonObject.code
        menuItem.jsonUrl = jsonObject.jsonUrl;
        menuItem.iconClass = jsonObject.iconClass;
        if (jsonObject.type) {
            menuItem.type = jsonObject.type;
        }
        return menuItem;
    }
}
export class MenuItems extends CustomArray {
    constructor() {
        super()
    }
    static menuItem () {
        let menuItem = [{
            name: '暂无数据',
            count: 0,
            macroId: ''
        }]
        return MenuItems.fromJsons(menuItem)
    }

    /**
     * @name: zkc
     * @msg: MOCK数据
     * @param {*}
     * @return {*}
     */
    static mock () {
        let mock = window.BASE_CONFIG.apiJson;
        return MenuItems.fromJsons(mock)
    }

    /**
     * @name: zkc
     * @msg: MOCK数据  用户权限管理
     * @param {*}
     * @return {*}
     */
    static mock1 () {
        // let mock = [
        //     { "macroId": 1, "name": "用户管理", "count": 0,"type":1,code:"Role_user"},
        //     { "macroId": 2, "name": "角色管理", "count": 0,"type":2,code:"Role_role" },
        //     { "macroId": 3, "name": "组织机构管理", "count": 0,"type":3,code:"Role_organization"},
        //     { "macroId": 4, "name": "功能权限管理", "count": 0,"type":4,code:"Role_function"}
        // ]
        return MenuItems.fromJsons(window.BASE_CONFIG.usermanagerMenus)
    }

    /**
 * @name: zkc
 * @msg: MOCK数据  用户权限管理
 * @param {*}
 * @return {*}
 */
    static mockLogsAndAlarms () {
        // let mock = [
        //     { "macroId": 1, "name": "访问日志", "count": 0,code:"log" },
        //     { "macroId": 2, "name": "服务告警", "count": 0,code:"alarm" }

        // ]
        return MenuItems.fromJsons(window.BASE_CONFIG.logsAndAlarms)
    }

    /**
   * @name: zkc
   * @msg: MOCK数据 设备管理
   * @param {*}
   * @return {*}
   */
    static mockDeviceMenu () {
        return MenuItems.fromJsons(window.BASE_CONFIG.mockDeviceMenu)
    }

    /**
  * @name: zkc
  * @msg: MOCK数据 用户管理
  * @param {*}
  * @return {*}
  */
    static mockUserMenu () {
        return MenuItems.fromJsons(window.BASE_CONFIG.mockUserMenu)
    }



    /**
    * @param {*} url 请求地址
    * @param {*} succeedCallback 正确回调
    * @param {*} errorCallback 错误回调
    * @returns 服务查询数据
    * @description 服务列表
    **/
    getMenu (url, succeedCallback, errorCallback) {
        AxiosConfig.sysBasic
            .get(url)
            .then(function (response) {
                var responseResult = null;
                if (response != null && response.data) {
                    if (response.data.rows) {

                    } else {
                        responseResult = response.data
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

    menuQuery (url, data, succeedCallback, errorCallback) {
        AxiosConfig.sysBasic
            .post(url, data)
            .then(function (response) {
                var responseResult = null;
                if (response != null && response.data) {
                    if (response.data.rows) {

                    } else {
                        responseResult = response.data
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
    static fromJsons (jsonObjects) {
        let keyValueItems = new MenuItems();
        if (!jsonObjects) return keyValueItems;

        let tempJsonItem = null;
        let tempkeyValueItem = null;
        for (let tempIndex = 0; tempIndex < jsonObjects.length; tempIndex++) {
            tempJsonItem = jsonObjects[tempIndex];
            tempkeyValueItem = MenuItem.fromJson(tempJsonItem);
            if (!tempkeyValueItem) continue;
            keyValueItems.push(tempkeyValueItem);
        }
        return keyValueItems;
    }
}
