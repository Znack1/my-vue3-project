/*
 * @Descripttion: 
 * @version: 1.0
 * @Author: zkc
 * @Date: 2021-04-09 14:32:52
 * @LastEditors: zkc
 * @LastEditTime: 2023-01-16 20:48:44
 * @input: no param
 * @out: no param
 */
// model/CustomUser.js
export default class CustomUser {
  constructor(data = {}) {
    this.id = data.id ?? null
    this.username = data.userName ?? null
    this.account = data.account ?? null
    this.password = data.password ?? null
    this.salt = data.salt ?? null
    this.phone = data.phone ?? null
    this.isOpen = data.isOpen ?? false
    this.isDelete = data.isDelete ?? null
    this.isAdmin = data.isAdmin ?? '0'
    this.creater = data.creater ?? null
    this.createTime = data.createTime ?? null
    this.updater = data.updater ?? null
    this.mail = data.mail ?? null
    this.orgId = data.orgId ?? null
    this.description = data.description ?? null
    this.code = data.code ?? null
    this.accountMd5 = data.accountMd5 ?? null
    this.imageUrl = data.imageUrl ?? '../assets/images/defaultImg.png'
  }

  static fromJson(json = {}) {
    return new CustomUser(json)
  }
}