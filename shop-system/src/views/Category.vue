<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const categories = ref([
  { id: 1, name: '女装', level: '一级分类', code: 'N001', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=women%20fashion%20clothing%20collection&image_size=square' },
  { id: 2, name: '男装', level: '一级分类', code: 'N002', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=men%20fashion%20clothing%20collection&image_size=square' },
  { id: 3, name: '鞋靴', level: '一级分类', code: 'N003', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20shoes%20collection%20footwear&image_size=square' },
  { id: 4, name: '连衣裙', level: '二级分类', code: 'N001-01', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20fashion&image_size=square' },
  { id: 5, name: 'T恤', level: '二级分类', code: 'N001-02', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=casual%20t-shirt%20fashion%20summer&image_size=square' },
  { id: 6, name: '衬衫', level: '二级分类', code: 'N002-01', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=formal%20shirt%20business%20fashion&image_size=square' }
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  name: '',
  level: '一级分类',
  code: '',
  image: ''
})
const formRef = ref(null)

const rules = {
  name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入分类编号', trigger: 'blur' }]
}

const openAddDialog = () => {
  isEdit.value = false
  form.value = { name: '', level: '一级分类', code: '', image: '' }
  dialogVisible.value = true
}

const openEditDialog = (row) => {
  isEdit.value = true
  form.value = { ...row }
  dialogVisible.value = true
}

const handleSave = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      if (isEdit.value) {
        const index = categories.value.findIndex(item => item.id === form.value.id)
        categories.value[index] = { ...form.value }
        ElMessage.success('编辑成功')
      } else {
        categories.value.push({ ...form.value, id: Date.now() })
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
    }
  })
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定删除该分类吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    categories.value = categories.value.filter(item => item.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleUpload = (file) => {
  form.value.image = URL.createObjectURL(file.raw)
  return false
}
</script>

<template>
  <div class="category-container">
    <el-card>
      <div class="card-header">
        <span class="title">分类管理</span>
        <el-button type="primary" @click="openAddDialog">新增分类</el-button>
      </div>
      <el-table :data="categories" border stripe class="category-table">
        <el-table-column prop="code" label="分类编号" width="150" />
        <el-table-column prop="name" label="分类名称" width="150" />
        <el-table-column prop="level" label="分类级别" width="120" />
        <el-table-column prop="image" label="分类图片">
          <template #default="scope">
            <img :src="scope.row.image" alt="" class="category-img" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog 
      :title="isEdit ? '编辑分类' : '新增分类'" 
      v-model="dialogVisible"
      width="500px"
      center
      @close="formRef.value && formRef.value.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" class="category-form">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="分类级别" prop="level">
          <el-select v-model="form.level" placeholder="请选择分类级别">
            <el-option label="一级分类" value="一级分类" />
            <el-option label="二级分类" value="二级分类" />
          </el-select>
        </el-form-item>
        <el-form-item label="分类编号" prop="code">
          <el-input v-model="form.code" placeholder="请输入分类编号" />
        </el-form-item>
        <el-form-item label="分类图片">
          <div class="upload-wrapper">
            <el-upload 
              class="upload-demo"
              action="#" 
              :show-file-list="false" 
              :before-upload="handleUpload"
              accept="image/*"
            >
              <img v-if="form.image" :src="form.image" class="upload-img" />
              <div v-else class="upload-placeholder">
                <i class="el-icon-plus"></i>
                <span>点击上传</span>
              </div>
            </el-upload>
            <div class="upload-tip">支持JPG、PNG格式</div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSave">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.category-container {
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

.category-table {
  margin-top: 10px;
}

.category-table :deep(.el-table__row:nth-child(odd)) {
  background-color: #f9f9f9;
}

.category-table :deep(.el-table__row:nth-child(even)) {
  background-color: #ffffff;
}

.category-img {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s;
}

.category-img:hover {
  transform: scale(1.1);
}

.category-form :deep(.el-form-item__label) {
  font-weight: 500;
}

.category-form :deep(.el-form-item__label::before) {
  color: #f56c6c;
  margin-right: 4px;
}

.upload-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.upload-demo {
  width: 120px;
  height: 120px;
  border: 2px dashed #d9d9d9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  overflow: hidden;
}

.upload-demo:hover {
  border-color: #409eff;
}

.upload-img {
  width: 116px;
  height: 116px;
  border-radius: 6px;
  object-fit: cover;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #999;
}

.upload-placeholder i {
  font-size: 28px;
  margin-bottom: 5px;
}

.upload-placeholder span {
  font-size: 12px;
}

.upload-tip {
  font-size: 12px;
  color: #999;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 20px;
}
</style>
