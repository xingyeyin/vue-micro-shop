<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const orderId = route.query.id

const order = ref({
  id: orderId || 'DD20240611001',
  customer: '张三',
  phone: '138****1234',
  email: 'zhangsan@example.com',
  status: 'pending',
  statusLabel: '待付款',
  payMethod: '微信支付',
  payTime: '2024-06-11 10:35:00',
  createTime: '2024-06-11 10:30:00',
  amount: 258.00,
  shippingFee: 0,
  totalAmount: 258.00,
  remark: '',
  address: {
    name: '张三',
    phone: '13812345678',
    province: '浙江省',
    city: '杭州市',
    district: '西湖区',
    detail: '文三路 xxx 号 xxx 小区 x 栋 xxx 室'
  },
  items: [
    { id: 1, productId: 1, name: '时尚休闲T恤', spec: 'L码', color: '白色', price: 129, count: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white&image_size=square' },
    { id: 2, productId: 3, name: '运动休闲鞋', spec: '42码', color: '黑色', price: 129, count: 1, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20black&image_size=square' }
  ],
  logistics: {
    company: '',
    trackingNo: ''
  },
  logs: [
    { time: '2024-06-11 10:30:00', action: '用户下单', operator: '系统' },
    { time: '2024-06-11 10:35:00', action: '用户支付成功', operator: '系统' }
  ]
})

const statusMap = { pending: '待付款', shipped: '已发货', completed: '已完成', cancelled: '已取消' }

const showShipModal = ref(false)
const logisticsForm = ref({ company: '', trackingNo: '' })

const handleShip = () => {
  if (!logisticsForm.value.company || !logisticsForm.value.trackingNo) {
    ElMessage.warning('请填写完整物流信息')
    return
  }
  ElMessageBox.confirm('确定发货此订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    order.value.status = 'shipped'
    order.value.statusLabel = '已发货'
    order.value.logistics = { ...logisticsForm.value }
    order.value.logs.unshift({ time: new Date().toLocaleString(), action: '商家发货', operator: '管理员' })
    showShipModal.value = false
    ElMessage.success('发货成功')
  }).catch(() => {})
}

const handleCancel = () => {
  ElMessageBox.confirm('确定强制取消此订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    order.value.status = 'cancelled'
    order.value.statusLabel = '已取消'
    order.value.logs.unshift({ time: new Date().toLocaleString(), action: '商家取消订单', operator: '管理员' })
    ElMessage.success('订单已取消')
  }).catch(() => {})
}

const handleAddRemark = () => {
  ElMessage.info('备注功能开发中')
}

const goBack = () => {
  router.push('/order')
}
</script>

<template>
  <div class="order-detail-container">
    <div class="detail-header">
      <div class="header-left">
        <button class="back-btn" @click="goBack">
          <i class="el-icon-arrow-left"></i> 返回
        </button>
        <h2 class="page-title">订单详情</h2>
      </div>
      <div class="header-right">
        <span :class="['status-badge', order.status]">{{ order.statusLabel }}</span>
      </div>
    </div>

    <div class="detail-content">
      <el-card class="info-card">
        <div class="card-title">基本信息</div>
        <div class="info-grid">
          <div class="info-item"><label>订单编号</label><span>{{ order.id }}</span></div>
          <div class="info-item"><label>下单时间</label><span>{{ order.createTime }}</span></div>
          <div class="info-item"><label>支付方式</label><span>{{ order.payMethod }}</span></div>
          <div class="info-item"><label>支付时间</label><span>{{ order.payTime || '未支付' }}</span></div>
          <div class="info-item"><label>订单金额</label><span class="amount">¥{{ order.amount.toFixed(2) }}</span></div>
          <div class="info-item"><label>运费</label><span>¥{{ order.shippingFee.toFixed(2) }}</span></div>
          <div class="info-item total"><label>实付金额</label><span class="total-amount">¥{{ order.totalAmount.toFixed(2) }}</span></div>
        </div>
      </el-card>

      <el-card class="info-card">
        <div class="card-title">用户信息</div>
        <div class="user-info">
          <div class="user-avatar">
            <i class="el-icon-user"></i>
          </div>
          <div class="user-detail">
            <div class="user-name">{{ order.customer }}</div>
            <div class="user-contact">电话：{{ order.phone }}</div>
            <div class="user-contact">邮箱：{{ order.email }}</div>
          </div>
        </div>
      </el-card>

      <el-card class="info-card">
        <div class="card-title">收货地址</div>
        <div class="address-content">
          <i class="el-icon-map-marker"></i>
          <div class="address-text">
            <div class="address-user">{{ order.address.name }} {{ order.address.phone }}</div>
            <div class="address-detail">{{ order.address.province }}{{ order.address.city }}{{ order.address.district }}{{ order.address.detail }}</div>
          </div>
        </div>
      </el-card>

      <el-card class="info-card">
        <div class="card-title">商品明细</div>
        <div class="product-list">
          <div class="product-item" v-for="item in order.items" :key="item.id">
            <img :src="item.image" class="product-img" />
            <div class="product-info">
              <div class="product-name">{{ item.name }}</div>
              <div class="product-spec">{{ item.color }} / {{ item.spec }}</div>
              <div class="product-price">¥{{ item.price }}</div>
            </div>
            <div class="product-count">x{{ item.count }}</div>
          </div>
        </div>
      </el-card>

      <el-card class="info-card">
        <div class="card-title">物流信息</div>
        <div v-if="order.logistics.trackingNo" class="logistics-info">
          <div class="logistics-item">物流公司：{{ order.logistics.company }}</div>
          <div class="logistics-item">运单号：{{ order.logistics.trackingNo }}</div>
        </div>
        <div v-else class="no-logistics">
          <span>暂无物流信息</span>
        </div>
      </el-card>

      <el-card class="info-card">
        <div class="card-title">操作日志</div>
        <div class="log-list">
          <div class="log-item" v-for="(log, index) in order.logs" :key="index">
            <div class="log-time">{{ log.time }}</div>
            <div class="log-content">{{ log.action }} - {{ log.operator }}</div>
          </div>
        </div>
      </el-card>
    </div>

    <div class="action-bar">
      <el-button v-if="order.status === 'pending'" type="primary" @click="showShipModal = true">发货</el-button>
      <el-button v-if="order.status === 'pending'" type="danger" @click="handleCancel">取消订单</el-button>
      <el-button type="default" @click="handleAddRemark">添加备注</el-button>
    </div>

    <el-dialog title="填写物流信息" v-model="showShipModal" width="400px">
      <el-form :model="logisticsForm">
        <el-form-item label="物流公司">
          <el-input v-model="logisticsForm.company" placeholder="请输入物流公司名称" />
        </el-form-item>
        <el-form-item label="运单号">
          <el-input v-model="logisticsForm.trackingNo" placeholder="请输入运单号" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="default" @click="showShipModal = false">取消</el-button>
        <el-button type="primary" @click="handleShip">确认发货</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.order-detail-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #fff;
  border-bottom: 1px solid #eee;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 15px;
  background: #f5f5f5;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: #666;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.status-badge {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.pending { background: #fff7e6; color: #d48806; }
.status-badge.shipped { background: #e6f7ff; color: #1890ff; }
.status-badge.completed { background: #f6ffed; color: #52c41a; }
.status-badge.cancelled { background: #fff1f0; color: #f5222d; }

.detail-content {
  padding: 20px;
}

.info-card {
  margin-bottom: 20px;
  border-radius: 12px;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
}

.info-item label {
  color: #999;
  font-size: 14px;
}

.info-item span {
  color: #333;
  font-size: 14px;
}

.info-item .amount {
  color: #f56c6c;
}

.info-item.total {
  grid-column: 1 / -1;
}

.total-amount {
  font-size: 18px;
  font-weight: 600;
  color: #f56c6c;
}

.user-info {
  display: flex;
  gap: 15px;
}

.user-avatar {
  width: 60px;
  height: 60px;
  background: #f5f5f5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #999;
}

.user-detail {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.user-contact {
  font-size: 13px;
  color: #999;
  margin-bottom: 4px;
}

.address-content {
  display: flex;
  gap: 12px;
}

.address-content i {
  font-size: 20px;
  color: #f56c6c;
}

.address-text {
  flex: 1;
}

.address-user {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 5px;
}

.address-detail {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}

.product-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.product-item {
  display: flex;
  align-items: center;
  padding: 10px;
  background: #f9f9f9;
  border-radius: 8px;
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
  font-weight: 500;
  color: #333;
}

.product-spec {
  font-size: 12px;
  color: #999;
  margin: 5px 0;
}

.product-price {
  font-size: 14px;
  font-weight: 600;
  color: #f56c6c;
}

.product-count {
  font-size: 14px;
  color: #666;
}

.logistics-info {
  padding: 10px;
  background: #f9f9f9;
  border-radius: 8px;
}

.logistics-item {
  font-size: 14px;
  color: #333;
  margin-bottom: 5px;
}

.logistics-item:last-child {
  margin-bottom: 0;
}

.no-logistics {
  text-align: center;
  padding: 20px;
  color: #999;
}

.log-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.log-item {
  padding: 10px;
  background: #f9f9f9;
  border-radius: 8px;
}

.log-time {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.log-content {
  font-size: 13px;
  color: #333;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 15px;
  padding: 15px 20px;
  background: #fff;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.05);
}

.action-bar .el-button {
  flex: 1;
  height: 44px;
}
</style>
