import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const isLogin = ref(false)
  const userInfo = ref({
    username: 'admin',
    password: '123456',
    avatar: 'https://picsum.photos/100/100'
  })

  const login = (username, password) => {
    if (username === userInfo.value.username && password === userInfo.value.password) {
      isLogin.value = true
      return true
    }
    return false
  }

  const logout = () => {
    isLogin.value = false
  }

  const updateInfo = (info) => {
    userInfo.value = { ...userInfo.value, ...info }
  }

  return { isLogin, userInfo, login, logout, updateInfo }
})
