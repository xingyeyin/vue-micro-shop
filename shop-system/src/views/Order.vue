<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const router = useRouter()

const orders = ref([
  { id: 'DD20240611001', customer: '张三', phone: '138****1234', amount: 258.00, status: 'pending', createTime: '2024-06-11 10:30', items: '时尚休闲T恤 x1, 运动休闲鞋 x1' },
  { id: 'DD20240611002', customer: '李四', phone: '139****5678', amount: 199.00, status: 'shipped', createTime: '2024-06-11 09:15', items: '潮流牛仔裤 x1' },
  { id: 'DD20240610003', customer: '王五', phone: '137****9012', amount: 399.00, status: 'completed', createTime: '2024-06-10 16:45', items: '品牌手提包 x1' },
  { id: 'DD20240610004', customer: '赵六', phone: '136****3456', amount: 999.00, status: 'pending', createTime: '2024-06-10 14:20', items: '智能手表 x1' },
  { id: 'DD20240609005', customer: '钱七', phone: '135****7890', amount: 159.00, status: 'completed', createTime: '2024-06-09 11:00', items: '商务衬衫 x1' },
  { id: 'DD20240609006', customer: '孙八', phone: '134****2345', amount: 299.00, status: 'shipped', createTime: '2024-06-09 08:30', items: '运动休闲鞋 x1' }
])

const statusOptions = [
  { label: '全部', value: '' },
  { label: '待付款', value: 'pending' },
  { label: '已发货', value: 'shipped' },
  { label: '已完成', value: 'completed' }
]

const searchKeyword = ref('')
const selectedStatus = ref('')

const getStatusLabel = (status) => {
  const map = { pending: '待付款', shipped: '已发货', completed: '已完成' }
  return map[status] || status
}

const getStatusClass = (status) => {
  const map = {
    pending: 'status-pending',
    shipped: 'status-shipped',
    completed: 'status-completed'
  }
  return map[status] || ''
}

const filteredOrders = ref(orders.value)

const filterOrders = () => {
  filteredOrders.value = orders.value.filter(order => {
    const matchKeyword = !searchKeyword.value || 
      order.id.includes(searchKeyword.value) || 
      order.customer.includes(searchKeyword.value)
    const matchStatus = !selectedStatus.value || order.status === selectedStatus.value
    return matchKeyword && matchStatus
  })
}

const handleShip = (id) => {
  ElMessageBox.confirm('确定发货此订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const order = orders.value.find(o => o.id === id)
    if (order) {
      order.status = 'shipped'
      filterOrders()
      ElMessage.success('发货成功')
    }
  }).catch(() => {})
}

const handleComplete = (id) => {
  ElMessageBox.confirm('确定完成此订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const order = orders.value.find(o => o.id === id)
    if (order) {
      order.status = 'completed'
      filterOrders()
      ElMessage.success('订单已完成')
    }
  }).catch(() => {})
}

const handleCancel = (id) => {
  ElMessageBox.confirm('确定取消此订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    orders.value = orders.value.filter(o => o.id !== id)
    filterOrders()
    ElMessage.success('订单已取消')
  }).catch(() => {})
}

const handleViewDetail = (order) => {
  router.push({ path: '/order-detail', query: { id: order.id } })
}
</script>

<template>
  <div class="order-container">
    <el-card>
      <div class="card-header">
        <span class="title">订单管理</span>
      </div>
      
      <div class="filter-bar">
        <el-input 
          v-model="searchKeyword" 
          placeholder="搜索订单号或客户名称" 
          class="search-input"
          clearable
          @input="filterOrders"
        >
          <template #prefix>
            <i class="el-icon-search"></i>
          </template>
        </el-input>
        <el-select 
          v-model="selectedStatus" 
          placeholder="订单状态" 
          class="status-select"
          @change="filterOrders"
        >
          <el-option 
            v-for="item in statusOptions" 
            :key="item.value" 
            :label="item.label" 
            :value="item.value" 
          />
        </el-select>
      </div>

      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-value">{{ orders.filter(o => o.status === 'pending').length }}</span>
          <span class="stat-label">待付款</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ orders.filter(o => o.status === 'shipped').length }}</span>
          <span class="stat-label">已发货</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ orders.filter(o => o.status === 'completed').length }}</span>
          <span class="stat-label">已完成</span>
        </div>
        <div class="stat-item total">
          <span class="stat-value">¥{{ orders.reduce((sum, o) => sum + o.amount, 0).toFixed(2) }}</span>
          <span class="stat-label">总销售额</span>
        </div>
      </div>

      <el-table :data="filteredOrders" border stripe class="order-table">
        <el-table-column prop="id" label="订单编号" width="160" />
        <el-table-column prop="customer" label="客户名称" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="amount" label="订单金额" width="120">
          <template #default="scope">
            <span class="amount-text">¥{{ scope.row.amount.toFixed(2) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="items" label="商品信息" min-width="200" />
        <el-table-column prop="status" label="订单状态" width="120">
          <template #default="scope">
            <span :class="['status-tag', getStatusClass(scope.row.status)]">
              {{ getStatusLabel(scope.row.status) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="下单时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="handleViewDetail(scope.row)">详情</el-button>
            <el-button 
              v-if="scope.row.status === 'pending'" 
              type="success" 
              size="small" 
              @click="handleShip(scope.row.id)"
            >发货</el-button>
            <el-button 
              v-if="scope.row.status === 'shipped'" 
              type="info" 
              size="small" 
              @click="handleComplete(scope.row.id)"
            >完成</el-button>
            <el-button 
              v-if="scope.row.status === 'pending'" 
              type="danger" 
              size="small" 
              @click="handleCancel(scope.row.id)"
            >取消</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.order-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.filter-bar {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 10px;
}

.search-input {
  flex: 1;
  max-width: 300px;
}

.status-select {
  width: 150px;
}

.stats-row {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.stat-item {
  flex: 1;
  text-align: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.stat-item.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.stat-item.total .stat-value {
  color: #fff;
}

.stat-label {
  display: block;
  font-size: 13px;
  color: #999;
  margin-top: 5px;
}

.stat-item.total .stat-label {
  color: rgba(255, 255, 255, 0.8);
}

.order-table {
  margin-top: 10px;
}

.order-table :deep(.el-table__row:nth-child(odd)) {
  background-color: #f9f9fa;
}

.order-table :deep(.el-table__row:nth-child(even)) {
  background-color: #ffffff;
}

.amount-text {
  color: #f56c6c;
  font-weight: bold;
}

.status-tag {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-pending {
  background: #fff7e6;
  color: #d48806;
}

.status-shipped {
  background: #e6f7ff;
  color: #1890ff;
}

.status-completed {
  background: #f6ffed;
  color: #52c41a;
}
</style>