<script setup>
import { ref, reactive } from 'vue'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'
import { Plus, Check, RefreshRight, User, Lock } from '@element-plus/icons-vue'

const userStore = useUserStore()

const form = reactive({
  username: userStore.userInfo.username,
  password: '',
  confirmPassword: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在6-20之间', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const formRef = ref(null)
const avatar = ref(userStore.userInfo.avatar)

const handleSave = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      userStore.updateInfo({
        username: form.username,
        password: form.password,
        avatar: avatar.value
      })
      ElMessage.success('修改成功')
    }
  })
}

const handleReset = () => {
  formRef.value.resetFields()
  form.username = userStore.userInfo.username
}

const handleUpload = (file) => {
  avatar.value = URL.createObjectURL(file.raw)
  return false
}
</script>

<template>
  <div class="profile-container">
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <span class="title">个人中心</span>
        </div>
      </template>
      
      <el-row :gutter="40">
        <el-col :span="8" class="avatar-section">
          <div class="avatar-wrapper">
            <el-upload 
              action="#" 
              :show-file-list="false" 
              :before-upload="handleUpload"
              class="avatar-uploader"
            >
              <img :src="avatar" class="avatar" />
              <div class="upload-mask">
                <el-icon class="upload-icon"><Plus /></el-icon>
                <span class="upload-text">点击上传</span>
              </div>
            </el-upload>
          </div>
          <div class="avatar-title">头像设置</div>
          <div class="upload-tips">支持 JPG、PNG 格式</div>
        </el-col>
        
        <el-col :span="16" class="form-section">
          <el-form 
            ref="formRef" 
            :model="form" 
            :rules="rules" 
            label-width="100px"
            class="profile-form"
          >
            <el-form-item label="用户名" prop="username">
              <el-input
                v-model="form.username"
                placeholder="请输入用户名"
                clearable
              >
                <template #prefix><el-icon><User /></el-icon></template>
              </el-input>
            </el-form-item>

            <el-form-item label="密码" prop="password">
              <el-input
                v-model="form.password"
                type="password"
                placeholder="请输入新密码"
                show-password
              >
                <template #prefix><el-icon><Lock /></el-icon></template>
              </el-input>
            </el-form-item>

            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input
                v-model="form.confirmPassword"
                type="password"
                placeholder="请再次输入密码"
                show-password
              >
                <template #prefix><el-icon><Lock /></el-icon></template>
              </el-input>
            </el-form-item>
            
            <el-form-item class="button-group">
              <el-button type="primary" @click="handleSave" class="save-btn">
                <el-icon><Check /></el-icon>
                保存修改
              </el-button>
              <el-button @click="handleReset" class="reset-btn">
                <el-icon><RefreshRight /></el-icon>
                重置
              </el-button>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<style scoped>
.profile-container {
  padding: 20px;
  min-height: calc(100vh - 140px);
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
}

.profile-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  padding-left: 12px;
  border-left: 4px solid #409eff;
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 20px;
  border-right: 1px solid #ebeef5;
}

.avatar-wrapper {
  margin-bottom: 20px;
}

.avatar-uploader {
  position: relative;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
}

.avatar-uploader:hover {
  transform: scale(1.02);
}

.avatar-uploader:hover .upload-mask {
  opacity: 1;
}

.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ebeef5;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.upload-mask {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.upload-icon {
  font-size: 28px;
  color: #fff;
  margin-bottom: 4px;
}

.upload-text {
  font-size: 12px;
  color: #fff;
}

.avatar-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin-bottom: 8px;
}

.upload-tips {
  font-size: 12px;
  color: #909399;
}

.form-section {
  padding: 30px 20px;
}

.profile-form {
  max-width: 400px;
}

.button-group {
  margin-top: 40px;
  margin-bottom: 0;
}

.save-btn {
  background: linear-gradient(135deg, #409eff 0%, #3a8ee6 100%);
  border: none;
  padding: 12px 32px;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
  transition: all 0.3s ease;
}

.save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
}

.save-btn .el-icon {
  margin-right: 6px;
}

.reset-btn {
  padding: 12px 24px;
  font-weight: 500;
  margin-left: 12px;
  transition: all 0.3s ease;
}

.reset-btn:hover {
  transform: translateY(-2px);
}

.reset-btn .el-icon {
  margin-right: 6px;
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
}

:deep(.el-input__wrapper) {
  padding: 8px 15px;
  border-radius: 8px;
  box-shadow: 0 0 0 1px #dcdfe6 inset;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #409eff inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #409eff inset;
}

:deep(.el-input__inner) {
  font-size: 14px;
}

:deep(.el-input__prefix) {
  color: #909399;
}
</style>
