<!--
  文件: Profile.vue
  对应: 课本图8-10~8-11 + 完整登录注册入口
  组件: van-cell-group, van-cell, van-button
  功能: 未登录/已登录双场景，新增优惠券/积分/会员/聊天入口
-->
<script setup>
import { useUserStore } from '../store/user'
import { useCartStore } from '../store/cart'
import { useRouter } from 'vue-router'
import { showConfirmDialog, showToast } from 'vant'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const orderTypes = [
  { name: '待付款', icon: 'pending-payment', color: '#ff6b6b' },
  { name: '待发货', icon: 'logistics', color: '#4ecdc4' },
  { name: '待收货', icon: 'package-o', color: '#ffe66d' },
  { name: '待评价', icon: 'chat-o', color: '#95e1d3' },
  { name: '售后', icon: 'after-sale', color: '#a8e6cf' }
]

const goLogin = () => router.push('/login')

const handleLogout = async () => {
  try {
    await showConfirmDialog({ message: '确定退出登录？' })
    userStore.logout()
    showToast('已退出登录')
  } catch (e) {}
}

const goCart = () => router.push('/cart')
const goPoints = () => router.push('/points')
const goVip = () => router.push('/vip')
const goCoupons = () => router.push('/coupons')
const goMessage = () => router.push('/message')

const handleOrder = (name) => {
  router.push(`/orders?status=${name}`)
}

const goToAllOrders = () => {
  router.push('/orders')
}

const goToAddress = () => {
  router.push('/address')
}

const goToSettings = () => {
  router.push('/settings')
}

const goToReview = () => {
  router.push('/review')
}

const goToAftersale = () => {
  router.push('/aftersale/list')
}

const goToAdmin = () => {
  window.open('http://localhost:5174', '_blank')
}
</script>

<template>
  <div class="profile-page">
    <!-- 未登录状态 -->
    <template v-if="!userStore.isLogin">
      <div class="login-header">
        <div class="avatar-placeholder">
          <van-icon name="user-o" size="50" color="#fff" />
        </div>
        <div class="login-tip">登录后享受更多会员特权</div>
        <van-button 
          type="primary" 
          round 
          color="linear-gradient(135deg, #fff 0%, #f0f0f0 100%)"
          @click="goLogin"
          class="login-btn"
        >
          <span class="login-btn-text">登录 / 注册</span>
        </van-button>
      </div>

      <!-- 未登录提示 -->
      <div class="guest-tip">
        <span>💡 游客模式下部分功能受限</span>
      </div>

      <!-- 灰化菜单 -->
      <van-cell-group inset class="menu-group">
        <van-cell title="🛒 购物车" is-link @click="goCart" />
        <van-cell title="🎫 优惠券" is-link @click="goLogin" />
        <van-cell title="💎 积分商城" is-link @click="goLogin" />
        <van-cell title="👑 会员中心" is-link @click="goLogin" />
        <van-cell title="💬 我的消息" is-link @click="goMessage" />
      </van-cell-group>
    </template>

    <!-- 已登录状态 -->
    <template v-else>
      <!-- 头部用户信息 -->
      <div class="user-header">
        <div class="user-bg"></div>
        <div class="user-content">
          <img :src="userStore.userInfo.avatar" alt="" class="user-avatar" />
          <div class="user-detail">
            <div class="user-name-row">
              <span class="user-name">{{ userStore.userInfo.name }}</span>
              <span class="vip-tag">🥇 {{ userStore.userInfo.level }}</span>
            </div>
            <div class="user-phone">{{ userStore.userInfo.phone }}</div>
            <div class="user-points-row">
              <span>💎 积分：<strong>{{ userStore.userInfo.points }}</strong></span>
            </div>
          </div>
        </div>
        <button class="logout-btn" @click="handleLogout">退出</button>
      </div>

      <!-- 我的订单 -->
      <van-cell-group inset class="menu-group">
        <div class="order-section">
          <div class="order-header">
            <span class="order-title">我的订单</span>
            <span class="order-all">查看全部订单 <van-icon name="arrow" /></span>
          </div>
          <div class="order-types">
            <div 
              v-for="order in orderTypes" 
              :key="order.name" 
              class="order-item"
              @click="handleOrder(order.name)"
            >
              <div class="order-icon" :style="{ background: order.color }">
                <van-icon :name="order.icon" size="22" color="#fff" />
              </div>
              <span class="order-name">{{ order.name }}</span>
            </div>
          </div>
        </div>
      </van-cell-group>

      <!-- 功能菜单 -->
      <van-cell-group inset class="menu-group">
        <van-cell 
          title="🛒 我的购物车" 
          :value="`${cartStore.totalCount}件商品`"
          is-link 
          @click="goCart" 
        />
        <van-cell 
          title="🎫 我的优惠券" 
          :value="`${userStore.unusedCouponCount}张可用`"
          is-link 
          @click="goCoupons" 
        />
        <van-cell 
          title="💎 积分商城" 
          :value="`${userStore.userInfo.points}积分`"
          is-link 
          @click="goPoints" 
        />
        <van-cell 
          title="👑 会员中心" 
          :value="userStore.userInfo.level"
          is-link 
          @click="goVip" 
        />
        <van-cell 
          title="💬 消息会话" 
          is-link 
          @click="goMessage" 
        />
        <van-cell title="📦 收货地址" is-link @click="goToAddress" />
        <van-cell title="⭐ 我的评价" is-link @click="goToReview" />
        <van-cell title="🔄 我的售后" is-link @click="goToAftersale" />
        <van-cell title="⚙️ 设置" is-link @click="goToSettings" />
      </van-cell-group>

      <!-- 商家后台入口 -->
      <van-cell-group inset class="menu-group">
        <van-cell 
          title="🏢 商家后台管理" 
          value="点击登录"
          is-link 
          @click="goToAdmin" 
          class="admin-entry"
        />
      </van-cell-group>
    </template>
  </div>
</template>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 80px;
}

/* 未登录头部 */
.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.avatar-placeholder {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  border: 3px solid rgba(255, 255, 255, 0.4);
}

.login-tip {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 20px;
}

.login-btn {
  width: 200px;
  height: 44px;
}

.login-btn-text {
  color: #667eea;
  font-weight: 600;
  letter-spacing: 2px;
}

.guest-tip {
  margin: 15px;
  padding: 12px;
  background: #fff7e6;
  color: #d4880b;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
}

/* 已登录头部 */
.user-header {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 50px 20px 25px;
  color: #fff;
  margin-bottom: 15px;
}

.user-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 160px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 30px 30px;
  z-index: 0;
}

.user-content {
  position: relative;
  display: flex;
  align-items: center;
  z-index: 1;
}

.user-avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  object-fit: cover;
}

.user-detail {
  flex: 1;
  margin-left: 15px;
}

.user-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  font-size: 18px;
  font-weight: 700;
}

.vip-tag {
  font-size: 11px;
  background: linear-gradient(135deg, #ffd700, #ffb347);
  padding: 2px 10px;
  border-radius: 10px;
}

.user-phone {
  font-size: 13px;
  margin-top: 4px;
  opacity: 0.9;
}

.user-points-row {
  margin-top: 6px;
  font-size: 13px;
}

.user-points-row strong {
  color: #ffd700;
  font-size: 15px;
}

.logout-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 5px 15px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 15px;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
}

/* 菜单 */
.menu-group {
  margin-top: 15px;
  border-radius: 12px;
  overflow: hidden;
}

.menu-group :deep(.van-cell-group__inset) {
  margin: 15px;
}

/* 订单区 */
.order-section {
  padding: 15px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.order-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.order-all {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
}

.order-types {
  display: flex;
  justify-content: space-around;
}

.order-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.order-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.order-name {
  font-size: 12px;
  color: #666;
}
</style>
