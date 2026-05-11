/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2022-12-04 00:36:34
 * @LastEditors: zkc
 * @LastEditTime: 2022-12-04 00:36:40
 * @input: no param
 * @out: no param
 */
import Bus from 'vue';
let install = function (Vue) {
    // 设置eventBus
    Vue.prototype.bus = new Bus();
}
export default { install };