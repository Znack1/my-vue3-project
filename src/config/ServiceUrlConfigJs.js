``;
/*
 * @Description: In User Settings Edit
 * @Author: your name
 * @Date: 2019-07-17 15:07:49
 * @LastEditTime: 2023-01-15 00:08:52
 * @LastEditors: zkc
 */

export class ServiceUrlConfig {
    constructor() {
       
    }

}


// 基础ip
// ServiceUrlConfig.base_public_url = window.BASE_CONFIG.base_public_url;
// 登录接口
ServiceUrlConfig.login_login = "/fmanager/nuserlogin/oUserLogin";



// 设备相关
ServiceUrlConfig.device_selectByFilter = "/device/selectByFilter" // 查询
ServiceUrlConfig.device_create ="/device/create" // 创建
ServiceUrlConfig.device_deletemulti ="/device/deletemulti" //删除
ServiceUrlConfig.device_update ="/device/update"  //更新

// 单次出胶量
ServiceUrlConfig.hmjamount_selectByFilter ="/hmjamount/selectdcjl"
ServiceUrlConfig.hmjamount_exportoneamount="/hmjamount/exportoneamount"
// 合模机比例
ServiceUrlConfig.hmjscale_exporthmjscale="/hmjscale/exporthmjscale" // 导出
ServiceUrlConfig.hmjscale_selectByFilter = "/hmjscale/selectByFilter" // 查询

// 合模机比例重量
ServiceUrlConfig.hmjamount_exportblcszl ="/hmjamount/exportblcszl" // 导出
ServiceUrlConfig.hmjamount_selectblcszl = "/hmjamount/selectblcszl" // 查询

// 告警
ServiceUrlConfig.hmjoperation_selectByFilter = "/hmjoperation/selectByFilter"
ServiceUrlConfig.hmjoperation_exporthmloperation = "/hmjoperation/exporthmloperation"
// 出胶总量
ServiceUrlConfig.hmjamount_selectcjzl = "/hmjamount/selectcjzl"
ServiceUrlConfig.hmjamount_exportcjzl = "/hmjamount/exportcjzl"

// 合模机实时数据
ServiceUrlConfig.hmjrealtimedata_selecthmjrealtimedata = "/hmjrealtimedata/selecthmjrealtimedata"
ServiceUrlConfig.hmjoperation_select7daysAlarms="/hmjoperation/select7daysAlarms"

// 一体机相关接口

// 一体机实时数据
ServiceUrlConfig.ytjkaiguanliang_selectytjrealtimedata = "/ytjkaiguanliang/selectytjrealtimedata"
ServiceUrlConfig.hmjoperation_select7daysAlarms = "/hmjoperation/select7daysAlarms"


// 压力
ServiceUrlConfig.ytjamount_selectYtiPressureByFilter="/ytjamount/selectYtiPressureByFilter"
ServiceUrlConfig.ytjamount_exportYtjPressure = "/ytjamount/exportYtjPressure"

// 真空度
ServiceUrlConfig.ytjamount_selectYtjVacuumByFilter = "/ytjamount/selectYtjVacuumByFilter"
ServiceUrlConfig.ytjamount_exportYtjVacuumByFilter = "/ytjamount/selectYtjVacuumByFilter"

// 流量
ServiceUrlConfig.ytjamount_selectYtjFlowByFilter="/ytjamount/selectYtjFlowByFilter"
ServiceUrlConfig.ytjamount_exportYtjFlowByFilter = "/ytjamount/selectYtjFlowByFilter"

// 告警量
ServiceUrlConfig.ytjmessage_selectByFilter="/ytjmessage/selectByFilter"
ServiceUrlConfig.ytjmessage_exportByFilter = "/ytjmessage/selectByFilter"
     
// 一号定量
ServiceUrlConfig.ytjamount_selectYtjOneDcdlByFilter ="/ytjamount/selectYtjOneDcdlByFilter"
ServiceUrlConfig.ytjamount_exportYtjOneDcdlByFilter = "/ytjamount/exportYtjOneDcgzl"

// 2号定量
ServiceUrlConfig.ytjamount_selectYtjTwoDcdlByFilter = "/ytjamount/selectYtjTwoDcdlByFilter"
ServiceUrlConfig.ytjamount_exportYtjTwoDcdlByFilter = "/ytjamount/exportYtjOneDcgzl"

// 一号灌注量
ServiceUrlConfig.ytjamount_selectYtjOneDcgzlByFilter = "/ytjamount/selectYtjOneDcgzlByFilter"
ServiceUrlConfig.ytjamount_exportYtjOneDcgzlByFilter = "/ytjamount/exportYtjOneDcgzl"

// 二号灌注量
ServiceUrlConfig.ytjamount_selectYtjTwoDcgzlByFilter = "/ytjamount/selectYtjTwoDcgzlByFilter"
ServiceUrlConfig.ytjamount_exportYtjTwoDcgzlByFilter = "/ytjamount/exportYtjTwoDcgzl"

// 比例
ServiceUrlConfig.ytjscale_selectByFilter = "/ytjscale/selectByFilter"
ServiceUrlConfig.ytjscale_exportByFilter = "/ytjscale/exportByFilter"

// 出胶总量
ServiceUrlConfig.ytjamount_selectYtjCjzlByFilter = "/ytjamount/selectYtjCjzlByFilter"
ServiceUrlConfig.ytjamount_exportYtjCjzl = "/ytjamount/exportYtjCjzl"

// 单次冲洗量
ServiceUrlConfig.ytjdccxl_selectByFilter = "ytjdccxl/selectByFilter"

// 用户相关接口
ServiceUrlConfig.user_login="/user/login"
ServiceUrlConfig.user_create = "/user/create" // 新增用户
ServiceUrlConfig.user_update="/user/update" // 更新用户
ServiceUrlConfig.user_selectbyfilter = "/user/selectbyfilter" // 查询用户
ServiceUrlConfig.user_deletemulti ="/user/deletemulti"  // 删除用户
ServiceUrlConfig.user_uploadimag="/user/uploadimag"  // 头像