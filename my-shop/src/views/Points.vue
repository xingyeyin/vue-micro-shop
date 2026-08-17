<!--
  文件: Points.vue
  对应: 积分商城页面
  组件: van-nav-bar, van-grid, van-card, van-button
  功能: 积分商品兑换，扣除模拟积分
-->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { showToast, showConfirmDialog } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const pointsProducts = ref([
  { id: 1, name: '蓝牙耳机', points: 2500, original: 299, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20bluetooth%20earbuds%20modern%20tech&image_size=square' },
  { id: 2, name: '品牌水杯', points: 800, original: 89, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stainless%20steel%20water%20bottle%20elegant&image_size=square' },
  { id: 3, name: '精品毛巾套装', points: 600, original: 69, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20towel%20set%20cotton%20elegant&image_size=square' },
  { id: 4, name: '充电宝', points: 3000, original: 159, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=portable%20power%20bank%20modern%20tech&image_size=square' },
  { id: 5, name: '品牌背包', points: 5000, original: 399, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20backpack%20fashion%20travel&image_size=square' },
  { id: 6, name: '精美茶具', points: 1800, original: 199, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20tea%20set%20ceramic%20chinese%20style&image_size=square' }
])

const goBack = () => router.back()

const handleExchange = async (product) => {
  if (userStore.userInfo.points < product.points) {
    showToast('积分不足，快去做任务赚积分吧')
    return
  }
  try {
    await showConfirmDialog({
      title: '确认兑换',
      message: `兑换"${product.name}"将消耗 ${product.points} 积分`
    })
    const success = userStore.exchangePoints(product.points)
    if (success) {
      showToast({ message: '兑换成功', icon: 'success' })
    }
  } catch (e) {}
}

const handleCharge = () => {
  showConfirmDialog({
    title: '签到领积分',
    message: '签到成功可获得 50 积分'
  }).then(() => {
    userStore.addPoints(50)
    showToast({ message: '签到成功 +50 积分', icon: 'success' })
  }).catch(() => {})
}
</script>

<template>
  <div class="points-page">
    <div class="points-nav">
      <div class="nav-left" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <span class="nav-title">积分商城</span>
      <div class="nav-right"></div>
    </div>

    <!-- 积分头部 -->
    <div class="points-header">
      <div class="points-card">
        <div class="points-info">
          <span class="points-label">我的积分</span>
          <span class="points-num">{{ userStore.userInfo.points }}</span>
        </div>
        <div class="points-action" @click="handleCharge">
          <van-icon name="gift-o" size="16" />
          <span>每日签到</span>
        </div>
      </div>
    </div>

    <!-- 商品列表 -->
    <div class="products-section">
      <div class="section-title">
        <span>🎁 积分好礼</span>
        <span class="title-sub">积分抵现金，好礼兑不停</span>
      </div>
      <div class="products-grid">
        <div v-for="product in pointsProducts" :key="product.id" class="product-card">
          <img :src="product.image" alt="" class="product-img" />
          <div class="product-info">
            <div class="product-name">{{ product.name }}</div>
            <div class="product-price-row">
              <span class="points-val">{{ product.points }} 积分</span>
              <span class="original-val">¥{{ product.original }}</span>
            </div>
            <button 
              class="exchange-btn"
              :class="{ disabled: userStore.userInfo.points < product.points }"
              @click="handleExchange(product)"
            >
              {{ userStore.userInfo.points < product.points ? '积分不足' : '立即兑换' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.points-page {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 30px;
}

.points-nav {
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

/* 积分头部 */
.points-header {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  padding: 25px 16px 35px;
}

.points-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 12px;
  padding: 20px;
  backdrop-filter: blur(10px);
}

.points-info {
  display: flex;
  flex-direction: column;
}

.points-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 5px;
}

.points-num {
  font-size: 32px;
  font-weight: 700;
  color: #fff;
}

.points-action {
  display: flex;
  align-items: center;
  gap: 5px;
  background: #fff;
  color: #ff6b6b;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

/* 商品区 */
.products-section {
  margin: -15px 16px 0;
  background: #fff;
  border-radius: 12px;
  padding: 20px 15px;
  position: relative;
  z-index: 1;
}

.section-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 15px;
  font-size: 18px;
  font-weight: 700;
  color: #333;
}

.title-sub {
  font-size: 12px;
  color: #999;
  font-weight: 400;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.product-card {
  background: #fafafa;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s;
}

.product-card:active {
  transform: scale(0.98);
}

.product-img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.product-info {
  padding: 12px;
}

.product-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 10px;
}

.points-val {
  font-size: 15px;
  font-weight: 700;
  color: #ff6b6b;
}

.original-val {
  font-size: 11px;
  color: #999;
  text-decoration: line-through;
}

.exchange-btn {
  width: 100%;
  padding: 8px 0;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  border: none;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.exchange-btn.disabled {
  background: #ccc;
}
</style>
