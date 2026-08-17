import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 用户状态管理 - 扩展会员、积分、优惠券、登录注册
export const useUserStore = defineStore('user', () => {
  const isLogin = ref(false)
  const userInfo = ref({
    id: 1001,
    name: '时尚达人',
    phone: '138****8888',
    avatar: 'https://picsum.photos/100/100?random=20',
    level: '黄金会员',
    points: 2580,
    registerTime: '2024-03-15'
  })

  // 登录账号数据
  const accounts = ref([
    { username: 'admin', password: '123456', phone: '13800138000' }
  ])

  // 用户优惠券仓库
  const userCoupons = ref([
    { id: 1, name: '新人专享券', amount: 20, condition: 99, status: 'unused', expire: '2026-12-31' },
    { id: 2, name: '满减优惠券', amount: 50, condition: 299, status: 'unused', expire: '2026-12-31' }
  ])

  // 登录
  const login = (username, password) => {
    const account = accounts.value.find(
      a => a.username === username && a.password === password
    )
    if (account) {
      isLogin.value = true
      return true
    }
    return false
  }

  // 注册
  const register = (userData) => {
    const exist = accounts.value.find(a => a.username === userData.username)
    if (exist) return false
    accounts.value.push({
      username: userData.username,
      password: userData.password,
      phone: userData.phone
    })
    isLogin.value = true
    return true
  }

  // 退出登录
  const logout = () => {
    isLogin.value = false
  }

  // 领取优惠券
  const claimCoupon = (coupon) => {
    const exist = userCoupons.value.find(c => c.id === coupon.id)
    if (exist) {
      exist.status = 'unused'
      return '已重新领取'
    }
    userCoupons.value.push({
      ...coupon,
      status: 'unused'
    })
    return '领取成功'
  }

  // 使用优惠券
  const useCoupon = (id) => {
    const coupon = userCoupons.value.find(c => c.id === id)
    if (coupon) coupon.status = 'used'
  }

  // 兑换积分商品
  const exchangePoints = (cost) => {
    if (userInfo.value.points >= cost) {
      userInfo.value.points -= cost
      return true
    }
    return false
  }

  // 增加积分
  const addPoints = (points) => {
    userInfo.value.points += points
  }

  // 切换会员等级
  const upgradeLevel = (level) => {
    userInfo.value.level = level
  }

  // 累计未使用优惠券数量
  const unusedCouponCount = computed(() => {
    return userCoupons.value.filter(c => c.status === 'unused').length
  })

  return {
    isLogin,
    userInfo,
    accounts,
    userCoupons,
    login,
    register,
    logout,
    claimCoupon,
    useCoupon,
    exchangePoints,
    addPoints,
    upgradeLevel,
    unusedCouponCount
  }
})
