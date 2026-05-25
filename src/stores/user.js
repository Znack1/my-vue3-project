// store/user.js
import { defineStore } from 'pinia'
import CustomUser from '@/model/CustomUser'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null
  }),
  actions: {
    setUser(json) {
      this.currentUser = CustomUser.fromJson(json)
    }
  }
})