<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const form = ref({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在3-20之间', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在6-20之间', trigger: 'blur' }
  ]
}

const formRef = ref(null)

const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      const success = userStore.login(form.value.username, form.value.password)
      if (success) {
        ElMessage.success('登录成功，欢迎回来！')
        router.push('/home')
      } else {
        ElMessage.error('用户名或密码错误')
      }
    }
  })
}

const handleReset = () => {
  formRef.value.resetFields()
}
</script>

<template>
  <div class="login-container">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>
    
    <div class="login-wrapper">
      <div class="login-box">
        <div class="login-header">
          <div class="logo-icon">
            <svg viewBox="0 0 24 24" width="40" height="40">
              <path fill="#667eea" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h1 class="login-title">商家后台管理系统</h1>
          <p class="login-subtitle">高效管理，轻松运营</p>
        </div>
        
        <el-form 
          ref="formRef" 
          :model="form" 
          :rules="rules" 
          class="login-form"
          size="large"
        >
          <el-form-item prop="username" class="form-item">
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              clearable
            >
              <template #prefix><el-icon><User /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password" class="form-item">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              show-password
            >
              <template #prefix><el-icon><Lock /></el-icon></template>
            </el-input>
          </el-form-item>
          <el-form-item class="form-item btn-group">
            <el-button type="primary" @click="handleSubmit" class="submit-btn" :round="true">
              登 录
            </el-button>
            <el-button @click="handleReset" class="reset-btn" :round="true">
              重 置
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="login-footer">
          <div class="tips">
            <span class="tips-icon">💡</span>
            <span>默认账号：<strong>admin</strong> / 密码：<strong>123456</strong></span>
          </div>
        </div>
      </div>
      
      <div class="login-decoration">
        <div class="decoration-content">
          <h2>智能管理平台</h2>
          <p>一站式解决店铺运营管理问题</p>
          <div class="feature-list">
            <div class="feature-item">
              <span class="feature-icon">📦</span>
              <span>商品管理</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📊</span>
              <span>数据统计</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">🛒</span>
              <span>订单处理</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
}

/* 背景装饰 */
.bg-decoration {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.circle-1 {
  width: 400px;
  height: 400px;
  top: -100px;
  right: -100px;
  animation: float 6s ease-in-out infinite;
}

.circle-2 {
  width: 300px;
  height: 300px;
  bottom: -50px;
  left: -50px;
  animation: float 8s ease-in-out infinite reverse;
}

.circle-3 {
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: float 10s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

/* 登录容器 */
.login-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  padding: 20px;
  max-width: 1000px;
  width: 100%;
}

/* 登录框 */
.login-box {
  width: 420px;
  padding: 45px 40px;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.login-header {
  text-align: center;
  margin-bottom: 35px;
}

.logo-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.logo-icon svg {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.login-title {
  font-size: 26px;
  font-weight: 700;
  color: #333;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.login-subtitle {
  font-size: 14px;
  color: #999;
  margin: 0;
}

/* 表单样式 */
.login-form {
  margin-top: 0;
}

.form-item {
  margin-bottom: 24px;
}

.form-item :deep(.el-form-item__error) {
  font-size: 12px;
  padding-top: 4px;
}

.btn-group {
  margin-top: 35px;
  margin-bottom: 0;
}

.submit-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 4px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
}

.submit-btn:active {
  transform: translateY(0);
}

.reset-btn {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 4px;
  margin-top: 12px;
  border: 2px solid #e8e8e8;
  color: #666;
  transition: all 0.3s ease;
}

.reset-btn:hover {
  border-color: #667eea;
  color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

/* 提示信息 */
.login-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
}

.tips {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 13px;
  color: #999;
}

.tips-icon {
  font-size: 16px;
}

.tips strong {
  color: #667eea;
  font-weight: 600;
}

/* 右侧装饰 */
.login-decoration {
  display: none;
}

@media (min-width: 900px) {
  .login-decoration {
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: #fff;
    max-width: 400px;
  }
  
  .decoration-content h2 {
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 15px 0;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }
  
  .decoration-content p {
    font-size: 16px;
    margin: 0 0 40px 0;
    opacity: 0.9;
  }
  
  .feature-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .feature-item {
    display: flex;
    align-items: center;
    gap: 15px;
    font-size: 18px;
    font-weight: 500;
    background: rgba(255, 255, 255, 0.15);
    padding: 15px 25px;
    border-radius: 12px;
    backdrop-filter: blur(5px);
    transition: all 0.3s ease;
  }
  
  .feature-item:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateX(10px);
  }
  
  .feature-icon {
    font-size: 24px;
  }
}

/* 输入框聚焦效果 */
:deep(.el-input__wrapper) {
  padding: 8px 15px;
  border-radius: 10px;
  box-shadow: 0 0 0 1px #e8e8e8 inset;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #667eea inset;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px #667eea inset;
}

:deep(.el-input__inner) {
  font-size: 15px;
}
</style>
