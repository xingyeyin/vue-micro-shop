<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const reviews = ref([
  { id: 1, productName: '时尚休闲T恤', userName: '小明', score: 5, content: '质量很好，穿着很舒服！', status: 'pending', createTime: '2024-01-15 10:30' },
  { id: 2, productName: '运动休闲鞋', userName: '购物达人', score: 4, content: '整体还不错', status: 'approved', createTime: '2024-01-14 15:20' },
  { id: 3, productName: '商务衬衫', userName: '匿名用户', score: 3, content: '尺码偏小', status: 'rejected', createTime: '2024-01-13 09:10' }
])

const statusOptions = [
  { label: '全部', value: '' },
  { label: '待审核', value: 'pending' },
  { label: '已通过', value: 'approved' },
  { label: '已驳回', value: 'rejected' }
]

const searchKeyword = ref('')
const selectedStatus = ref('')

const getStatusLabel = (status) => {
  const map = { pending: '待审核', approved: '已通过', rejected: '已驳回' }
  return map[status] || status
}

const getStatusClass = (status) => {
  const map = { pending: 'status-pending', approved: 'status-approved', rejected: 'status-rejected' }
  return map[status] || ''
}

const handleApprove = (id) => {
  const review = reviews.value.find(r => r.id === id)
  if (review) {
    review.status = 'approved'
    ElMessage.success('审核通过')
  }
}

const handleReject = (id) => {
  ElMessageBox.prompt('请输入驳回理由', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(({ value }) => {
    const review = reviews.value.find(r => r.id === id)
    if (review) {
      review.status = 'rejected'
      ElMessage.success('已驳回')
    }
  }).catch(() => {})
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定删除此评价吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'error'
  }).then(() => {
    reviews.value = reviews.value.filter(r => r.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<template>
  <div class="review-container">
    <el-card>
      <div class="card-header">
        <span class="title">评价管理</span>
      </div>
      
      <div class="filter-bar">
        <el-input v-model="searchKeyword" placeholder="搜索商品名称" class="search-input" clearable />
        <el-select v-model="selectedStatus" placeholder="评价状态" class="status-select">
          <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </div>

      <el-table :data="reviews" border stripe class="review-table">
        <el-table-column prop="id" label="评价ID" width="100" />
        <el-table-column prop="productName" label="商品名称" width="180" />
        <el-table-column prop="userName" label="用户昵称" width="120" />
        <el-table-column prop="score" label="评分" width="80">
          <template #default="scope">
            <div class="score-stars">
              <span v-for="i in 5" :key="i" :class="['star', { active: i <= scope.row.score }]">★</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="content" label="评价内容" min-width="200" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <span :class="['status-tag', getStatusClass(scope.row.status)]">{{ getStatusLabel(scope.row.status) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="评价时间" width="160" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button v-if="scope.row.status === 'pending'" type="primary" size="small" @click="handleApprove(scope.row.id)">通过</el-button>
            <el-button v-if="scope.row.status === 'pending'" type="warning" size="small" @click="handleReject(scope.row.id)">驳回</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.review-container { padding: 20px; }
.card-header { margin-bottom: 20px; }
.title { font-size: 18px; font-weight: bold; color: #333; }
.filter-bar { display: flex; gap: 20px; margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px; }
.search-input { flex: 1; max-width: 300px; }
.status-select { width: 150px; }
.review-table { margin-top: 10px; }
.score-stars .star { color: #e0e0e0; font-size: 14px; }
.score-stars .star.active { color: #ffd21e; }
.status-tag { padding: 4px 12px; border-radius: 20px; font-size: 12px; }
.status-pending { background: #fff7e6; color: #d48806; }
.status-approved { background: #f6ffed; color: #52c41a; }
.status-rejected { background: #fff1f0; color: #f5222d; }
</style>
