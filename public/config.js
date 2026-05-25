/*
 * @Descripttion:
 * @version: 1.0
 * @Author: zkc
 * @Date: 2022-04-07 15:52:42
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-31 10:17:23
 * @input: no param
 * @out: no param
 */
window.BASE_CONFIG = {
	// 公网
	base_public_url: 'http://139.224.217.194:6060/cythings',
	base_public_user: 'http://139.224.217.194:6060/authority', // 用户基地址加项目

	mockDeviceMenu: [
		{ "macroId": 2, "name": "设备信息", "count": 0, "type": 2, code: "dev_info", iconClass: "icon-ziyuanpingtai-ziyuangongxiang" },
	], // 设备管理
	mockUserMenu: [
		{ "macroId": 2, "name": "用户列表", "count": 0, "type": 2, code: "dev_info", iconClass: "icon-ziyuanpingtai-ziyuangongxiang" },
	], // 用户管理
	svgs: {
		hmj: '../svg/hmj.svg',
		ytjprogress:'../svg/progress.svg'
	},
	// svgs: {
	// 	hmj: '../public/svg/hmj.svg'
	// },
	// 合模机统计详情
	TabsPanelConfig: [
		{ id: '1', name: '报警量(操作过程)', value: '1', componentName: 'UCAlaramList' },
		{ id: '2', name: '出胶总量', value: '2', componentName: 'UCGelatinizationList' },
		{ id: '3', name: '单次出胶量', value: '3', componentName: 'UCSingleGelatinizationList' },
		{ id: '4', name: '比例', value: '4', componentName: 'UCProportionList' },
		{ id: '5', name: '比例测试重量', value: '5', componentName: 'UCFlowList' },
	],
	// 一体机统计详情
	YtjTabsPanelConfig: [
		{ id: '1', name: '报警量(操作过程)', value: '1', componentName: 'YtjMessage' },
		{ id: '2', name: '出胶总量', value: '2', componentName: 'UCYtjCjzl' },
		{ id: '3', name: '1#单次定量', value: '3', componentName: 'UCYtjDcdl2' },
		{ id: '3', name: '2#单次定量', value: '9', componentName: 'UCYtjDcdl' },
		{ id: '3', name: '1#单次灌注量', value: '10', componentName: 'UCYtjDcgzl' },
		{ id: '3', name: '2#单次灌注量', value: '4', componentName: 'UCYtjDcgzl2' },
		{ id: '3', name: '比例', value: '5', componentName: 'UCYtjScale' },
		{ id: '3', name: '流量', value: '6', componentName: 'UCYtjFlowList' },
		{ id: '4', name: '压力', value: '7', componentName: 'UCYtjPressure' },
		{ id: '5', name: '真空度', value: '8', componentName: 'UCYtjVancuum' },
	],

	// 省市json
	districts: [
		{
			"name": "山东",
			"code": "",
			"nodeID": 64,
			"parentNodeID": 1,
			"level": -1,
			"children": [
				{
					"name": "济南",
					"code": "",
					"nodeID": 6403,
					"parentNodeID": 64,
					"level": -1,
					"children": [],
					"alias": null
				}
			],
			"alias": null
		}, {
			"name": "河北",
			"code": "",
			"nodeID": 12,
			"parentNodeID": 1,
			"level": -1,
			"children": [
				{
					"name": "邯郸",
					"code": "",
					"nodeID":16403,
					"parentNodeID": 12,
					"level": -1,
					"children": [],
					"alias": null
				}
			],
			"alias": null
		}
	]


};
