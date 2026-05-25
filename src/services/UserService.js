/*
 * @Descripttion: 
 * @version: 
 * @Author: zkc
 * @Date: 2026-05-12 22:51:42
 * @LastEditors: zkc
 * @LastEditTime: 2026-05-12 23:18:51
 */
/* ==========================
 *  UserService（用户服务）
 * ========================== */
import { STORAGE_KEYS } from '@/constants/storageKeys'
import CustomUser from '../model/CustomUser'

export class UserService {

  /**
   * 登录
   */
  static async login(account, password) {
    const { data } = await AxiosConfig.fmanager.post(
      ServiceUrlConfig.user_login,
      { account, password }
    )

    if (data.code !== 'ok') {
      throw new Error(data.msg || '登录失败')
    }

    return CustomUser.fromJson(data.data)
  }

  /**
   * 新增用户
   */
  static async add(customUser) {
    const filter = {
      username: customUser.username,
      password: md5(customUser.password)
    }
    const { data } = await AxiosConfig.fmanager.post(
      ServiceUrlConfig.user_add,
      filter
    )
    return data
  }

  /**
   * 修改用户
   */
  static async update(customUser) {
    const filter = {
      username: customUser.username,
      password: md5(customUser.password)
    }
    const { data } = await AxiosConfig.fmanager.post(
      ServiceUrlConfig.user_update,
      filter
    )
    return data
  }

  /**
   * 退出登录
   */
  static logout() {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USERNAME)
    location.href = '/login'
  }
}