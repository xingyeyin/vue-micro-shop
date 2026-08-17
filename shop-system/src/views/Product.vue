<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()

const products = ref([
  { 
    id: 1, 
    code: 'P001', 
    name: '时尚休闲T恤', 
    price: 99, 
    category: '女装', 
    stock: 100, 
    desc: '高品质纯棉面料，舒适透气', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20casual%20t-shirt%20white%20cotton&image_size=square' 
  },
  { 
    id: 2, 
    code: 'P002', 
    name: '潮流牛仔裤', 
    price: 199, 
    category: '女装', 
    stock: 50, 
    desc: '修身版型，时尚百搭', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20jeans%20women%20blue%20denim&image_size=square' 
  },
  { 
    id: 3, 
    code: 'P003', 
    name: '运动休闲鞋', 
    price: 299, 
    category: '鞋靴', 
    stock: 80, 
    desc: '轻便舒适，防滑耐磨', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sports%20casual%20shoes%20white%20sneakers&image_size=square' 
  },
  { 
    id: 4, 
    code: 'P004', 
    name: '品牌手提包', 
    price: 399, 
    category: '箱包', 
    stock: 30, 
    desc: '真皮材质，精致做工', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20handbag%20leather%20elegant%20purse&image_size=square' 
  },
  { 
    id: 5, 
    code: 'P005', 
    name: '商务衬衫', 
    price: 159, 
    category: '男装', 
    stock: 60, 
    desc: '简约设计，品质面料', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20shirt%20men%20formal%20white&image_size=square' 
  },
  { 
    id: 6, 
    code: 'P006', 
    name: '智能手表', 
    price: 999, 
    category: '数码', 
    stock: 25, 
    desc: '多功能智能穿戴设备', 
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20modern%20fitness%20tracker&image_size=square' 
  }
])

const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  code: '',
  name: '',
  price: '',
  category: '',
  stock: '',
  desc: '',
  image: ''
})
const formRef = ref(null)

const rules = {
  code: [{ required: true, message: '请输入商品编号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  price: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
  stock: [{ required: true, message: '请输入库存', trigger: 'blur' }]
}

const categoryOptions = [
  { label: '女装', value: '女装' },
  { label: '男装', value: '男装' },
  { label: '鞋靴', value: '鞋靴' },
  { label: '箱包', value: '箱包' },
  { label: '配饰', value: '配饰' },
  { label: '数码', value: '数码' }
]

const openAddDialog = () => {
  isEdit.value = false
  form.value = { code: '', name: '', price: '', category: '', stock: '', desc: '', image: '' }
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
        const index = products.value.findIndex(item => item.id === form.value.id)
        products.value[index] = { ...form.value }
        ElMessage.success('编辑成功')
      } else {
        products.value.push({ ...form.value, id: Date.now() })
        ElMessage.success('新增成功')
      }
      dialogVisible.value = false
    }
  })
}

const handleDelete = (id) => {
  ElMessageBox.confirm('确定删除该商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    products.value = products.value.filter(item => item.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {})
}

const handleUpload = (file) => {
  form.value.image = URL.createObjectURL(file.raw)
  return false
}

onMounted(() => {
  if (route.query.add === 'true') {
    openAddDialog()
  }
})
</script>

<template>
  <div class="product-container">
    <el-card>
      <div class="card-header">
        <span class="title">商品管理</span>
        <el-button type="primary" @click="openAddDialog">新增商品</el-button>
      </div>
      <el-table :data="products" border stripe class="product-table">
        <el-table-column prop="code" label="商品编号" width="120" />
        <el-table-column prop="name" label="商品名称" width="150" />
        <el-table-column prop="price" label="商品价格" width="100">
          <template #default="scope">
            <span class="price-text">¥{{ scope.row.price }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="商品分类" width="100" />
        <el-table-column prop="stock" label="库存数量" width="100" />
        <el-table-column prop="desc" label="商品简介" min-width="180" />
        <el-table-column prop="image" label="商品图片" width="120">
          <template #default="scope">
            <img :src="scope.row.image" alt="" class="product-img" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog 
      :title="isEdit ? '编辑商品' : '新增商品'" 
      v-model="dialogVisible"
      width="650px"
      center
      @close="formRef.value && formRef.value.resetFields()"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" class="product-form">
        <div class="form-section">
          <div class="section-title">基本信息</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="商品编号" prop="code">
                <el-input v-model="form.code" placeholder="请输入商品编号" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="商品名称" prop="name">
                <el-input v-model="form.name" placeholder="请输入商品名称" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        
        <div class="form-section">
          <div class="section-title">价格库存</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="商品价格" prop="price">
                <el-input v-model="form.price" type="number" placeholder="请输入价格">
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="库存数量" prop="stock">
                <el-input v-model="form.stock" type="number" placeholder="请输入库存" />
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <div class="form-section">
          <div class="section-title">分类与图片</div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item label="商品分类">
                <el-select v-model="form.category" placeholder="请选择分类" style="width: 100%">
                  <el-option 
                    v-for="item in categoryOptions" 
                    :key="item.value" 
                    :label="item.label" 
                    :value="item.value" 
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="商品图片">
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
                      <span>上传图片</span>
                    </div>
                  </el-upload>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <div class="form-section">
          <div class="section-title">商品描述</div>
          <el-form-item label="商品简介">
            <el-input 
              v-model="form.desc" 
              type="textarea" 
              :rows="3" 
              placeholder="请输入商品简介"
              maxlength="200"
              show-word-limit
            />
          </el-form-item>
        </div>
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
.product-container {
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

.product-table {
  margin-top: 10px;
}

.product-table :deep(.el-table__row:nth-child(odd)) {
  background-color: #f9f9f9;
}

.product-table :deep(.el-table__row:nth-child(even)) {
  background-color: #ffffff;
}

.price-text {
  color: #f56c6c;
  font-weight: bold;
}

.product-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s;
}

.product-img:hover {
  transform: scale(1.1);
}

.product-form :deep(.el-form-item__label) {
  font-weight: 500;
}

.product-form :deep(.el-form-item__label::before) {
  color: #f56c6c;
  margin-right: 4px;
}

.form-section {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px dashed #ebeef5;
}

.form-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #409eff;
  margin-bottom: 15px;
  padding-left: 10px;
  border-left: 3px solid #409eff;
}

.upload-wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.upload-demo {
  width: 100px;
  height: 100px;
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
  width: 96px;
  height: 96px;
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
  font-size: 24px;
  margin-bottom: 5px;
}

.upload-placeholder span {
  font-size: 12px;
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 20px;
}
</style>
