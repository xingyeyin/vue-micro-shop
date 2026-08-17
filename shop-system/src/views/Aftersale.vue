<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const aftersales = ref([
  { id: 'SH001', orderId: 'DD20240112001', productName: '运动休闲鞋', type: 'refund', typeLabel: '仅退款', status: 'pending', amount: 299, createTime: '2024-01-15 14:30', reason: '不想要了' },
  { id: 'SH002', orderId: 'DD20240113002', productName: '商务衬衫', type: 'return', typeLabel: '退货退款', status: 'approved', amount: 159, createTime: '2024-01-16 10:20', reason: '尺码不合适' },
  { id: 'SH003', orderId: 'DD20240114003', productName: '时尚休闲T恤', type: 'return', typeLabel: '退货退款', status: 'completed', amount: 99, createTime: '2024-01-17 09:15', reason: '质量问题' }
])

const statusOptions = [
  { label: '全部', value: '' },
  { label: '待审核', value: 'pending' },
  { label: '已同意', value: 'approved' },
  { label: '已拒绝', value: 'rejected' },
  { label: '已完成', value: 'completed' }
]

const searchKeyword = ref('')
const selectedStatus = ref('')

const getStatusLabel = (status) => {
  const map = { pending: '待审核', approved: '已同意', rejected: '已拒绝', completed: '已完成' }
  return map[status] || status
}

const getStatusClass = (status) => {
  const map = { pending: 'status-pending', approved: 'status-approved', rejected: 'status-rejected', completed: 'status-completed' }
  return map[status] || ''
}

const handleApprove = (id) => {
  ElMessageBox.confirm('确定同意此售后申请吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const aftersale = aftersales.value.find(a => a.id === id)
    if (aftersale) {
      aftersale.status = 'approved'
      ElMessage.success('已同意售后')
    }
  }).catch(() => {})
}

const handleReject = (id) => {
  ElMessageBox.prompt('请输入拒绝理由', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(({ value }) => {
    const aftersale = aftersales.value.find(a => a.id === id)
    if (aftersale) {
      aftersale.status = 'rejected'
      ElMessage.success('已拒绝售后')
    }
  }).catch(() => {})
}

const handleComplete = (id) => {
  ElMessageBox.confirm('确认收到退货并退款吗？', '提示', {
    confirmButtonText: '确认退款',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    const aftersale = aftersales.value.find(a => a.id === id)
    if (aftersale) {
      aftersale.status = 'completed'
      ElMessage.success('退款完成')
    }
  }).catch(() => {})
}
</script>

<template>
  <div class="aftersale-container">
    <el-card>
      <div class="card-header">
        <span class="title">售后管理</span>
      </div>
      
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索订单号或商品名称" class="search-input" clearable />
        <el-select v-model="selectedStatus" placeholder="售后状态" class="status-select">
          <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </div>

      <el-table :data="aftersales" border stripe class="aftersale-table">
        <el-table-column prop="id" label="售后单号" width="120" />
        <el-table-column prop="orderId" label="订单号" width="140" />
        <el-table-column prop="productName" label="商品名称" width="180" />
        <el-table-column prop="typeLabel" label="售后类型" width="100">
          <template #default="scope">
            <span :class="['type-tag', scope.row.type]">{{ scope.row.typeLabel }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="reason" label="售后原因" width="150" />
        <el-table-column prop="amount" label="金额" width="100">
          <template #default="scope"><span class="amount-text">¥{{ scope.row.amount }}</span></template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <span :class="['status-tag', getStatusClass(scope.row.status)]">{{ getStatusLabel(scope.row.status) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="申请时间" width="160" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button v-if="scope.row.status === 'pending'" type="primary" size="small" @click="handleApprove(scope.row.id)">同意</el-button>
            <el-button v-if="scope.row.status === 'pending'" type="danger" size="small" @click="handleReject(scope.row.id)">拒绝</el-button>
            <el-button v-if="scope.row.status === 'approved' && scope.row.type === 'return'" type="info" size="small" @click="handleComplete(scope.row.id)">确认退款</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.aftersale-container { padding: 20px; }
.card-header { margin-bottom: 20px; }
.title { font-size: 18px; font-weight: bold; color: #333; }
.filter-bar { display: flex; gap: 20px; margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px; }
.search-input { flex: 1; max-width: 300px; }
.status-select { width: 150px; }
.aftersale-table { margin-top: 10px; }
.type-tag { padding: 4px 10px; border-radius: 4px; font-size: 12px; }
.type-tag.refund { background: #fff5f5; color: #ff4d4f; }
.type-tag.return { background: #fff7e6; color: #fa8c16; }
.amount-text { color: #f56c6c; font-weight: bold; }
.status-tag { padding: 4px 12px; border-radius: 20px; font-size: 12px; }
.status-pending { background: #fff7e6; color: #d48806; }
.status-approved { background: #e6f7ff; color: #1890ff; }
.status-rejected { background: #fff1f0; color: #f5222d; }
.status-completed { background: #f6ffed; color: #52c41a; }
</style>
