<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showLoadingToast, closeToast } from 'vant'

const router = useRouter()
const loading = ref(true)
const activeTab = ref('all')

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'pending', label: '售后中' },
  { key: 'approved', label: '已同意' },
  { key: 'rejected', label: '已拒绝' },
  { key: 'completed', label: '已完成' }
]

const aftersales = ref([
  {
    id: 'SH20240115001',
    orderId: 'DD20240114002',
    productName: '运动休闲鞋',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square',
    type: 'refund',
    typeLabel: '仅退款',
    status: 'pending',
    statusLabel: '待审核',
    amount: 299,
    createTime: '2024-01-15 14:30'
  },
  {
    id: 'SH20240116002',
    orderId: 'DD20240113005',
    productName: '商务衬衫',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20blue&image_size=square',
    type: 'return',
    typeLabel: '退货退款',
    status: 'approved',
    statusLabel: '已同意',
    amount: 159,
    createTime: '2024-01-16 10:20'
  },
  {
    id: 'SH20240117003',
    orderId: 'DD20240112008',
    productName: '时尚连衣裙',
    productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20dress%20elegant%20women&image_size=square',
    type: 'return',
    typeLabel: '退货退款',
    status: 'completed',
    statusLabel: '已完成',
    amount: 399,
    createTime: '2024-01-17 09:15'
  }
])

const filteredAftersales = computed(() => {
  if (activeTab.value === 'all') return aftersales.value
  return aftersales.value.filter(item => item.status === activeTab.value)
})

const statusColors = {
  pending: '#ff9500',
  approved: '#07c160',
  rejected: '#ff4d4f',
  completed: '#999'
}

const goDetail = (aftersaleId) => {
  router.push('/aftersale/detail/' + aftersaleId)
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  showLoadingToast({
    message: '加载中...',
    forbidClick: true,
    loadingType: 'spinner'
  })
  
  setTimeout(() => {
    closeToast()
    loading.value = false
  }, 500)
})
</script>

<template>
  <div class="aftersale-list-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">我的售后</div>
      <div class="nav-placeholder"></div>
    </div>

    <div class="tabs-header">
      <div 
        v-for="tab in tabs" 
        :key="tab.key"
        class="tab-item"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </div>
    </div>

    <div v-if="loading" class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">加载中...</div>
    </div>

    <div v-else-if="filteredAftersales.length === 0" class="empty-state">
      <van-icon name="file-text" size="60" color="#ccc" />
      <div class="empty-text">暂无售后订单</div>
    </div>

    <div v-else class="aftersale-list">
      <div 
        class="aftersale-item" 
        v-for="item in filteredAftersales" 
        :key="item.id"
        @click="goDetail(item.id)"
      >
        <div class="item-header">
          <span class="aftersale-id">售后单号：{{ item.id }}</span>
          <span class="order-id">订单号：{{ item.orderId }}</span>
        </div>
        
        <div class="item-content">
          <img :src="item.productImage" class="product-img" alt="" />
          <div class="product-info">
            <div class="product-name">{{ item.productName }}</div>
            <div class="product-meta">
              <span class="type-tag">{{ item.typeLabel }}</span>
              <span class="amount">金额：¥{{ item.amount }}</span>
            </div>
            <div class="create-time">{{ item.createTime }}</div>
          </div>
        </div>

        <div class="item-footer">
          <span class="status-tag" :style="{ color: statusColors[item.status] }">
            {{ item.statusLabel }}
          </span>
          <van-icon name="arrow-right" size="16" color="#999" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.aftersale-list-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.nav-header {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  z-index: 100;
}

.nav-back {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}

.nav-back:active {
  background: #f5f5f5;
}

.nav-title {
  flex: 1;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-align: center;
}

.nav-placeholder {
  width: 36px;
}

.tabs-header {
  display: flex;
  background: #fff;
  padding: 0 16px;
  border-bottom: 1px solid #f0f0f0;
}

.tab-item {
  flex: 1;
  padding: 14px 0;
  text-align: center;
  font-size: 14px;
  color: #666;
  position: relative;
}

.tab-item.active {
  color: #ff4d4f;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 24px;
  height: 3px;
  background: #ff4d4f;
  border-radius: 2px;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 100px;
  gap: 15px;
}

.loading-text {
  font-size: 14px;
  color: #999;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 150px;
  gap: 15px;
}

.empty-text {
  font-size: 14px;
  color: #999;
}

.aftersale-list {
  padding: 16px;
}

.aftersale-item {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.aftersale-id {
  font-size: 12px;
  color: #666;
}

.order-id {
  font-size: 12px;
  color: #999;
}

.item-content {
  display: flex;
}

.product-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
}

.product-info {
  flex: 1;
  margin-left: 12px;
}

.product-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.product-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 8px 0;
}

.type-tag {
  padding: 2px 8px;
  background: #fff5f5;
  color: #ff4d4f;
  font-size: 12px;
  border-radius: 4px;
}

.amount {
  font-size: 12px;
  color: #999;
}

.create-time {
  font-size: 12px;
  color: #999;
}

.item-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #f5f5f5;
}

.status-tag {
  font-size: 14px;
  font-weight: 500;
}
</style>
