<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showConfirmDialog } from 'vant'

const router = useRouter()

const addresses = ref([
  {
    id: 1,
    name: '张三',
    phone: '138****8888',
    province: '广东省',
    city: '广州市',
    district: '天河区',
    detail: '珠江新城xx大厦1801室',
    isDefault: true
  },
  {
    id: 2,
    name: '李四',
    phone: '139****9999',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '中关村科技园xx号楼',
    isDefault: false
  }
])

const showAddModal = ref(false)
const formData = ref({
  name: '',
  phone: '',
  province: '',
  city: '',
  district: '',
  detail: '',
  isDefault: false
})

const provinces = ['广东省', '北京市', '上海市', '浙江省', '江苏省']
const cities = {
  '广东省': ['广州市', '深圳市', '东莞市', '佛山市'],
  '北京市': ['北京市'],
  '上海市': ['上海市'],
  '浙江省': ['杭州市', '宁波市', '温州市'],
  '江苏省': ['南京市', '苏州市', '无锡市']
}

const handleProvinceChange = () => {
  formData.value.city = ''
  formData.value.district = ''
}

const handleAdd = () => {
  if (!formData.value.name || !formData.value.phone || !formData.value.province || !formData.value.detail) {
    showToast('请填写完整信息')
    return
  }
  
  if (formData.value.isDefault) {
    addresses.value.forEach(addr => addr.isDefault = false)
  }
  
  addresses.value.push({
    id: Date.now(),
    ...formData.value,
    phone: formData.value.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  })
  
  showToast('添加成功')
  showAddModal.value = false
  resetForm()
}

const resetForm = () => {
  formData.value = {
    name: '',
    phone: '',
    province: '',
    city: '',
    district: '',
    detail: '',
    isDefault: false
  }
}

const handleSetDefault = async (id) => {
  try {
    await showConfirmDialog({ message: '确定设为默认地址？' })
    addresses.value.forEach(addr => {
      addr.isDefault = addr.id === id
    })
    showToast('已设为默认地址')
  } catch (e) {}
}

const handleEdit = (addr) => {
  formData.value = {
    name: addr.name,
    phone: addr.phone.replace(/\*/g, ''),
    province: addr.province,
    city: addr.city,
    district: addr.district,
    detail: addr.detail,
    isDefault: addr.isDefault
  }
  showAddModal.value = true
}

const handleDelete = async (id) => {
  try {
    await showConfirmDialog({ message: '确定删除该地址？' })
    const index = addresses.value.findIndex(a => a.id === id)
    if (index > -1) {
      addresses.value.splice(index, 1)
      showToast('已删除')
    }
  } catch (e) {}
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="address-page">
    <van-nav-bar title="收货地址" left-arrow @click-left="goBack" />

    <!-- 地址列表 -->
    <div class="address-list">
      <div v-if="addresses.length === 0" class="empty-state">
        <van-empty description="暂无收货地址" />
        <van-button 
          type="primary" 
          round 
          color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
          @click="showAddModal = true"
        >
          添加地址
        </van-button>
      </div>

      <div v-for="addr in addresses" :key="addr.id" class="address-card">
        <div class="address-header">
          <div class="address-user">
            <span class="user-name">{{ addr.name }}</span>
            <span class="user-phone">{{ addr.phone }}</span>
          </div>
          <span v-if="addr.isDefault" class="default-tag">默认</span>
        </div>
        <div class="address-detail">
          {{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail }}
        </div>
        <div class="address-actions">
          <van-button 
            size="small" 
            type="default" 
            @click="handleSetDefault(addr.id)"
          >设为默认</van-button>
          <van-button 
            size="small" 
            type="default" 
            @click="handleEdit(addr)"
          >编辑</van-button>
          <van-button 
            size="small" 
            type="danger" 
            @click="handleDelete(addr.id)"
          >删除</van-button>
        </div>
      </div>
    </div>

    <!-- 添加按钮 -->
    <div v-if="addresses.length > 0" class="add-btn-wrapper">
      <van-button 
        type="primary" 
        round 
        color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        @click="showAddModal = true"
      >
        + 添加新地址
      </van-button>
    </div>

    <!-- 添加/编辑弹窗 -->
    <van-popup v-model:show="showAddModal" position="bottom" :safe-area-inset-bottom="true">
      <div class="modal-content">
        <div class="modal-header">
          <span class="modal-title">添加收货地址</span>
          <van-icon name="cross" @click="showAddModal = false" class="modal-close" />
        </div>
        
        <van-cell-group inset class="form-group">
          <van-cell title="收货人" required>
            <template #right-icon>
              <van-field v-model="formData.name" placeholder="请输入收货人姓名" />
            </template>
          </van-cell>
          
          <van-cell title="手机号" required>
            <template #right-icon>
              <van-field v-model="formData.phone" placeholder="请输入手机号" type="number" />
            </template>
          </van-cell>
          
          <van-cell title="所在地区">
            <template #right-icon>
              <van-picker 
                :columns="[provinces, cities[formData.province] || []]"
                :default-index="[0, 0]"
                @change="(e) => { formData.province = e.detail.value[0]; formData.city = e.detail.value[1] }"
                placeholder="请选择地区"
              />
            </template>
          </van-cell>
          
          <van-cell title="详细地址" required>
            <template #right-icon>
              <van-field v-model="formData.detail" placeholder="请输入详细地址" />
            </template>
          </van-cell>
          
          <van-cell>
            <template #right-icon>
              <van-switch v-model="formData.isDefault" active-color="#667eea" />
            </template>
            <span>设为默认地址</span>
          </van-cell>
        </van-cell-group>
        
        <div class="modal-footer">
          <van-button 
            type="primary" 
            round 
            color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
            @click="handleAdd"
          >
            保存地址
          </van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style scoped>
.address-page {
  min-height: 100vh;
  background: #f7f8fa;
  padding-bottom: 100px;
}

.address-list {
  padding: 15px;
}

.empty-state {
  padding: 80px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.address-card {
  background: #fff;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 15px;
}

.address-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.address-user {
  display: flex;
  gap: 15px;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.user-phone {
  font-size: 14px;
  color: #666;
}

.default-tag {
  font-size: 11px;
  color: #fff;
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 3px 10px;
  border-radius: 10px;
}

.address-detail {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin-bottom: 12px;
}

.address-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.add-btn-wrapper {
  position: fixed;
  bottom: 80px;
  left: 15px;
  right: 15px;
}

.modal-content {
  padding: 20px;
  padding-bottom: calc(20px + env(safe-area-inset-bottom));
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.modal-close {
  font-size: 20px;
  color: #999;
}

.form-group {
  margin-bottom: 20px;
}

.modal-footer {
  padding-top: 10px;
}
</style>