<!--
  文件: Coupons.vue
  对应: 优惠券列表页面
  组件: van-nav-bar, van-tabs, van-tab
  功能: 优惠券领取、使用、查看状态
-->
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { showToast } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const activeTab = ref('all') // all / unused / used / expired

// 全部可领取的优惠券
const allCoupons = ref([
  { id: 101, name: '新人专享券', amount: 20, condition: 99, status: 'unclaimed', expire: '2026-12-31' },
  { id: 102, name: '满减优惠券', amount: 50, condition: 299, status: 'unclaimed', expire: '2026-12-31' },
  { id: 103, name: '超级满减券', amount: 100, condition: 599, status: 'unclaimed', expire: '2026-11-30' },
  { id: 104, name: '会员专享', amount: 30, condition: 199, status: 'unclaimed', expire: '2026-12-31' },
  { id: 105, name: '限时折扣券', amount: 15, condition: 50, status: 'unclaimed', expire: '2026-12-31' }
])

const myCoupons = computed(() => userStore.userCoupons)

const filteredCoupons = computed(() => {
  if (activeTab.value === 'all') return allCoupons.value
  if (activeTab.value === 'unused') return myCoupons.value.filter(c => c.status === 'unused')
  if (activeTab.value === 'used') return myCoupons.value.filter(c => c.status === 'used')
  return []
})

const goBack = () => router.back()

const handleClaim = (coupon) => {
  const result = userStore.claimCoupon(coupon)
  showToast({ message: result, icon: 'success' })
}

const handleUse = (coupon) => {
  router.push('/cart')
}

const goCart = () => {
  router.push('/cart')
}
</script>

<template>
  <div class="coupons-page">
    <div class="coupons-nav">
      <div class="nav-left" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <span class="nav-title">优惠券中心</span>
      <div class="nav-right" @click="goCart">
        <van-icon name="shopping-cart-o" size="20" />
      </div>
    </div>

    <!-- 统计 -->
    <div class="coupons-stats">
      <div class="stat-item">
        <span class="stat-num">{{ userStore.unusedCouponCount }}</span>
        <span class="stat-label">未使用</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-num">{{ myCoupons.filter(c => c.status === 'used').length }}</span>
        <span class="stat-label">已使用</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <span class="stat-num">{{ myCoupons.length + allCoupons.length }}</span>
        <span class="stat-label">可领取</span>
      </div>
    </div>

    <!-- Tab -->
    <div class="tab-bar">
      <div 
        v-for="tab in [{key:'all',label:'全部'},{key:'unused',label:'我的未用'},{key:'used',label:'已使用'}]"
        :key="tab.key"
        :class="['tab-item', { active: activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >{{ tab.label }}</div>
    </div>

    <!-- 列表 -->
    <div class="coupons-list">
      <div v-if="filteredCoupons.length === 0" class="empty-tip">
        <span>暂无优惠券</span>
      </div>
      <div v-for="coupon in filteredCoupons" :key="coupon.id" class="coupon-item">
        <div class="coupon-left">
          <div class="coupon-amount">
            <span class="amount-symbol">¥</span>
            <span class="amount-num">{{ coupon.amount }}</span>
          </div>
          <div class="coupon-condition">满{{ coupon.condition }}元可用</div>
        </div>
        <div class="coupon-divider"></div>
        <div class="coupon-right">
          <div class="coupon-name">{{ coupon.name }}</div>
          <div class="coupon-expire">有效期至 {{ coupon.expire }}</div>
          <button 
            v-if="coupon.status === 'unclaimed'"
            class="claim-btn"
            @click="handleClaim(coupon)"
          >立即领取</button>
          <button 
            v-else-if="coupon.status === 'unused'"
            class="use-btn"
            @click="handleUse(coupon)"
          >立即使用</button>
          <button 
            v-else
            class="used-btn"
            disabled
          >已使用</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.coupons-page {
  min-height: 100vh;
  background: #f8f9fa;
  padding-bottom: 30px;
}

.coupons-nav {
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
  cursor: pointer;
}

.nav-title {
  font-size: 16px;
  font-weight: 600;
}

/* 统计 */
.coupons-stats {
  display: flex;
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  margin: 15px;
  border-radius: 12px;
  padding: 20px;
  color: #fff;
}

.stat-item {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.stat-num {
  font-size: 24px;
  font-weight: 700;
}

.stat-label {
  font-size: 12px;
  opacity: 0.9;
}

.stat-divider {
  width: 1px;
  background: rgba(255, 255, 255, 0.3);
}

/* Tab */
.tab-bar {
  display: flex;
  background: #fff;
  margin: 0 15px;
  border-radius: 8px;
  padding: 5px;
  margin-bottom: 15px;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 8px 0;
  font-size: 13px;
  color: #666;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-item.active {
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
}

/* 列表 */
.coupons-list {
  padding: 0 15px;
}

.empty-tip {
  text-align: center;
  padding: 50px 0;
  color: #999;
  font-size: 14px;
}

.coupon-item {
  display: flex;
  background: #fff;
  border-radius: 10px;
  margin-bottom: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.coupon-left {
  width: 110px;
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
  padding: 20px 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coupon-amount {
  display: flex;
  align-items: baseline;
  justify-content: center;
}

.amount-symbol {
  font-size: 16px;
}

.amount-num {
  font-size: 32px;
  font-weight: 700;
}

.coupon-condition {
  font-size: 11px;
  margin-top: 5px;
  opacity: 0.9;
}

.coupon-divider {
  width: 10px;
  background: #fff;
  position: relative;
}

.coupon-divider::before,
.coupon-divider::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  background: #f8f9fa;
  border-radius: 50%;
  left: -8px;
}

.coupon-divider::before { top: -8px; }
.coupon-divider::after { bottom: -8px; }

.coupon-right {
  flex: 1;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}

.coupon-name {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.coupon-expire {
  font-size: 11px;
  color: #999;
}

.claim-btn, .use-btn, .used-btn {
  align-self: flex-start;
  padding: 6px 18px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  margin-top: 5px;
}

.claim-btn {
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
  color: #fff;
}

.use-btn {
  background: #fff;
  color: #ff6b6b;
  border: 1px solid #ff6b6b;
}

.used-btn {
  background: #eee;
  color: #999;
}
</style>
