<!--
  文件: Vip.vue
  对应: 会员中心页面
  组件: van-nav-bar, van-cell-group, van-cell
  功能: 会员等级、积分明细、升级规则
-->
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { showToast, showConfirmDialog } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const levels = [
  { name: '普通会员', minPoints: 0, color: '#999', icon: '🥉' },
  { name: '白银会员', minPoints: 1000, color: '#c0c0c0', icon: '🥈' },
  { name: '黄金会员', minPoints: 2000, color: '#ffd700', icon: '🥇' },
  { name: '钻石会员', minPoints: 5000, color: '#b9f2ff', icon: '💎' },
  { name: '至尊会员', minPoints: 10000, color: '#ff6b6b', icon: '👑' }
]

const pointsHistory = ref([
  { id: 1, type: 'earn', desc: '每日签到', points: 50, time: '2026-06-11 10:00' },
  { id: 2, type: 'spend', desc: '兑换商品: 蓝牙耳机', points: -2500, time: '2026-06-10 15:30' },
  { id: 3, type: 'earn', desc: '购物奖励', points: 120, time: '2026-06-09 20:15' },
  { id: 4, type: 'earn', desc: '评价奖励', points: 30, time: '2026-06-08 09:00' }
])

const benefits = [
  { icon: '💰', name: '购物折扣', desc: '专享9.5折优惠' },
  { icon: '🚚', name: '免邮特权', desc: '每月2次免邮' },
  { icon: '🎁', name: '生日礼包', desc: '生日双倍积分' },
  { icon: '⚡', name: '专属客服', desc: '7×24小时服务' },
  { icon: '🎫', name: '专享券包', desc: '每月领取专属券' },
  { icon: '💎', name: '积分翻倍', desc: '购物积分2倍' }
]

const goBack = () => router.back()

const currentLevel = ref(userStore.userInfo.level)
const currentPoints = ref(userStore.userInfo.points)

const handleUpgrade = (level) => {
  showConfirmDialog({
    title: '切换会员等级',
    message: `模拟切换至${level.name}（演示功能）`
  }).then(() => {
    userStore.upgradeLevel(level.name)
    currentLevel.value = level.name
    showToast({ message: '切换成功', icon: 'success' })
  }).catch(() => {})
}

const handleChargePoints = () => {
  showConfirmDialog({
    title: '充值积分',
    message: '模拟充值 1000 积分（演示功能）'
  }).then(() => {
    userStore.addPoints(1000)
    currentPoints.value = userStore.userInfo.points
    showToast({ message: '充值成功 +1000 积分', icon: 'success' })
  }).catch(() => {})
}

const goPoints = () => router.push('/points')

const handleShowMore = () => {
  showToast('更多积分明细功能开发中')
}
</script>

<template>
  <div class="vip-page">
    <div class="vip-nav">
      <div class="nav-left" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <span class="nav-title">会员中心</span>
      <div class="nav-right"></div>
    </div>

    <!-- 会员头部 -->
    <div class="vip-header">
      <div class="user-info">
        <img :src="userStore.userInfo.avatar" alt="" class="user-avatar" />
        <div class="user-detail">
          <div class="user-name">{{ userStore.userInfo.name }}</div>
          <div class="user-level">
            <span class="level-icon">🥇</span>
            <span class="level-text">{{ currentLevel }}</span>
          </div>
        </div>
      </div>
      <div class="points-display">
        <div class="points-num">{{ currentPoints }}</div>
        <div class="points-label">当前积分</div>
      </div>
    </div>

    <!-- 等级进度 -->
    <div class="level-section">
      <div class="section-title">🎯 等级权益</div>
      <div class="level-list">
        <div 
          v-for="(level, index) in levels" 
          :key="level.name"
          :class="['level-item', { active: currentLevel === level.name }]"
          @click="handleUpgrade(level)"
        >
          <div class="level-icon-wrap" :style="{ background: level.color }">
            {{ level.icon }}
          </div>
          <div class="level-name">{{ level.name }}</div>
          <div class="level-points">{{ level.minPoints }}积分</div>
        </div>
      </div>
    </div>

    <!-- 专享权益 -->
    <div class="benefits-section">
      <div class="section-title">💎 专享权益</div>
      <div class="benefits-grid">
        <div v-for="benefit in benefits" :key="benefit.name" class="benefit-item">
          <div class="benefit-icon">{{ benefit.icon }}</div>
          <div class="benefit-name">{{ benefit.name }}</div>
          <div class="benefit-desc">{{ benefit.desc }}</div>
        </div>
      </div>
    </div>

    <!-- 操作按钮 -->
    <div class="action-buttons">
      <button class="action-btn primary" @click="handleChargePoints">
        💰 充值积分
      </button>
      <button class="action-btn" @click="goPoints">
        🎁 积分商城
      </button>
    </div>

    <!-- 积分明细 -->
    <div class="history-section">
      <div class="section-title-row">
        <span class="section-title">📋 积分明细</span>
        <span class="more" @click="handleShowMore">查看更多</span>
      </div>
      <div class="history-list">
        <div v-for="item in pointsHistory" :key="item.id" class="history-item">
          <div class="history-info">
            <div class="history-desc">{{ item.desc }}</div>
            <div class="history-time">{{ item.time }}</div>
          </div>
          <div :class="['history-points', item.type]">
            {{ item.type === 'earn' ? '+' : '' }}{{ item.points }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vip-page {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 30px;
}

.vip-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.nav-left, .nav-right {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
}

/* 会员头部 */
.vip-header {
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #ffd700 100%);
  color: #fff;
  padding: 30px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 3px solid #ffd700;
  object-fit: cover;
}

.user-name {
  font-size: 18px;
  font-weight: 700;
}

.user-level {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 5px;
}

.level-icon {
  font-size: 16px;
}

.level-text {
  font-size: 13px;
  background: rgba(255, 215, 0, 0.2);
  color: #ffd700;
  padding: 2px 10px;
  border-radius: 10px;
}

.points-display {
  text-align: center;
}

.points-num {
  font-size: 28px;
  font-weight: 700;
  color: #ffd700;
}

.points-label {
  font-size: 12px;
  opacity: 0.9;
}

/* 通用section */
.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #333;
  margin-bottom: 15px;
}

.section-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.more {
  font-size: 12px;
  color: #999;
}

/* 等级列表 */
.level-section, .benefits-section, .history-section {
  background: #fff;
  margin: 15px;
  padding: 20px 15px;
  border-radius: 12px;
}

.level-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.level-item {
  text-align: center;
  padding: 10px 0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.level-item.active {
  background: linear-gradient(135deg, #fff7e6, #ffe7ba);
}

.level-icon-wrap {
  width: 40px;
  height: 40px;
  margin: 0 auto 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.level-name {
  font-size: 11px;
  color: #333;
  font-weight: 500;
}

.level-points {
  font-size: 10px;
  color: #999;
  margin-top: 2px;
}

/* 权益 */
.benefits-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.benefit-item {
  text-align: center;
  padding: 15px 0;
  background: #fafafa;
  border-radius: 8px;
}

.benefit-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.benefit-name {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.benefit-desc {
  font-size: 11px;
  color: #999;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 12px;
  padding: 0 15px;
  margin-bottom: 15px;
}

.action-btn {
  flex: 1;
  padding: 12px;
  border-radius: 25px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid #ffd700;
  background: #fff;
  color: #b8860b;
  cursor: pointer;
}

.action-btn.primary {
  background: linear-gradient(135deg, #ffd700, #ffb347);
  color: #fff;
  border: none;
}

/* 明细 */
.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
}

.history-desc {
  font-size: 14px;
  color: #333;
}

.history-time {
  font-size: 11px;
  color: #999;
  margin-top: 3px;
}

.history-points {
  font-size: 16px;
  font-weight: 700;
}

.history-points.earn {
  color: #4caf50;
}

.history-points.spend {
  color: #ff6b6b;
}
</style>
