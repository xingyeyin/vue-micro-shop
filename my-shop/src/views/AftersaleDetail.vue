<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showToast, showLoadingToast, closeToast, showDialog } from 'vant'

const route = useRoute()
const router = useRouter()
const loading = ref(true)
const aftersaleId = route.params.id

const aftersale = ref({
  id: aftersaleId || 'SH20240115001',
  orderId: 'DD20240114002',
  type: 'refund',
  typeLabel: '仅退款',
  status: 'pending',
  statusLabel: '待审核',
  reason: '不想要了',
  description: '买错了尺码，希望退款',
  amount: 299,
  createTime: '2024-01-15 14:30',
  product: {
    id: 3,
    name: '运动休闲鞋',
    spec: '38码',
    color: '白色',
    price: 299,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square'
  },
  timeline: [
    { time: '2024-01-15 14:30', desc: '用户提交售后申请' },
    { time: '2024-01-15 14:35', desc: '系统已受理' }
  ],
  merchantRemark: ''
})

const showExpressInput = ref(false)
const expressNo = ref('')

const statusColors = {
  pending: '#ff9500',
  approved: '#07c160',
  rejected: '#ff4d4f',
  completed: '#999'
}

const submitExpress = () => {
  if (!expressNo.value.trim()) {
    showToast('请输入物流单号')
    return
  }
  showToast('物流单号已提交')
  showExpressInput.value = false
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
  <div class="aftersale-detail-page">
    <div class="nav-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <div class="nav-title">售后详情</div>
      <div class="nav-placeholder"></div>
    </div>

    <div v-if="loading" class="loading-state">
      <van-loading type="spinner" size="40px" color="#ff4d4f" />
      <div class="loading-text">加载中...</div>
    </div>

    <div v-else class="detail-content">
      <div class="status-card">
        <div class="status-info">
          <span class="status-tag" :style="{ background: statusColors[aftersale.status] }">
            {{ aftersale.statusLabel }}
          </span>
          <span class="type-tag">{{ aftersale.typeLabel }}</span>
        </div>
        <div class="id-info">
          <span>售后单号：{{ aftersale.id }}</span>
          <span>订单号：{{ aftersale.orderId }}</span>
        </div>
      </div>

      <div class="info-card">
        <div class="card-title">申请信息</div>
        <div class="info-item">
          <span class="label">申请原因</span>
          <span class="value">{{ aftersale.reason }}</span>
        </div>
        <div class="info-item">
          <span class="label">问题描述</span>
          <span class="value">{{ aftersale.description }}</span>
        </div>
        <div class="info-item">
          <span class="label">申请金额</span>
          <span class="value price">¥{{ aftersale.amount }}</span>
        </div>
        <div class="info-item">
          <span class="label">申请时间</span>
          <span class="value">{{ aftersale.createTime }}</span>
        </div>
      </div>

      <div class="info-card">
        <div class="card-title">商品信息</div>
        <div class="product-item">
          <img :src="aftersale.product.image" class="product-img" alt="" />
          <div class="product-info">
            <div class="product-name">{{ aftersale.product.name }}</div>
            <div class="product-spec">{{ aftersale.product.color }} / {{ aftersale.product.spec }}</div>
            <div class="product-price">¥{{ aftersale.product.price }}</div>
          </div>
        </div>
      </div>

      <div class="info-card">
        <div class="card-title">审核进度</div>
        <van-timeline>
          <van-timeline-item 
            v-for="(item, index) in aftersale.timeline" 
            :key="index"
            :color="index === aftersale.timeline.length - 1 ? '#ff4d4f' : '#999'"
          >
            <div class="timeline-time">{{ item.time }}</div>
            <div class="timeline-desc">{{ item.desc }}</div>
          </van-timeline-item>
        </van-timeline>
      </div>

      <div v-if="aftersale.merchantRemark" class="info-card">
        <div class="card-title">商家备注</div>
        <div class="remark-content">{{ aftersale.merchantRemark }}</div>
      </div>

      <div v-if="aftersale.status === 'approved' && aftersale.type === 'return'" class="info-card">
        <div class="card-title">退货物流</div>
        <div v-if="!showExpressInput" class="express-empty" @click="showExpressInput = true">
          <van-icon name="plus" size="24" color="#999" />
          <span>填写退货物流单号</span>
        </div>
        <div v-else class="express-form">
          <input 
            v-model="expressNo" 
            class="express-input" 
            placeholder="请输入物流单号"
          />
          <div class="express-buttons">
            <van-button type="default" size="small" @click="showExpressInput = false">取消</van-button>
            <van-button type="primary" size="small" @click="submitExpress">提交</van-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.aftersale-detail-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 30px;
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

.detail-content {
  padding: 16px;
}

.status-card {
  background: linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%);
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
}

.status-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.status-tag {
  padding: 6px 16px;
  background: rgba(255, 255, 255, 0.3);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border-radius: 20px;
}

.type-tag {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 14px;
  border-radius: 4px;
}

.id-info {
  display: flex;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
}

.info-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f5f5f5;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item .label {
  font-size: 14px;
  color: #999;
}

.info-item .value {
  font-size: 14px;
  color: #333;
}

.info-item .price {
  color: #ff4d4f;
  font-weight: 600;
}

.product-item {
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

.product-spec {
  font-size: 12px;
  color: #999;
  margin: 6px 0;
}

.product-price {
  font-size: 14px;
  font-weight: 600;
  color: #ff4d4f;
}

.timeline-time {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.timeline-desc {
  font-size: 14px;
  color: #333;
}

.remark-content {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}

.express-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  color: #999;
}

.express-empty span {
  margin-top: 8px;
  font-size: 14px;
}

.express-form {
  padding: 12px;
}

.express-input {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #eee;
  border-radius: 8px;
  font-size: 14px;
}

.express-buttons {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.express-buttons .van-button {
  flex: 1;
}
</style>
