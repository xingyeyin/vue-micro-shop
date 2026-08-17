<!--
  文件: Login.vue
  对应: 登录注册页面
  组件: van-nav-bar, van-cell-group, van-field, van-button
  功能: 完整登录注册全流程，支持表单校验
-->
<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../store/user'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const activeTab = ref('login') // login / register

const loginForm = reactive({
  username: '',
  password: ''
})

const registerForm = reactive({
  username: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

const loginErrors = ref({})
const registerErrors = ref({})

const validatePhone = (phone) => /^1[3-9]\d{9}$/.test(phone)

const handleLogin = () => {
  loginErrors.value = {}
  if (!loginForm.username) {
    loginErrors.value.username = '请输入用户名'
    return
  }
  if (loginForm.username.length < 3) {
    loginErrors.value.username = '用户名长度至少3位'
    return
  }
  if (!loginForm.password) {
    loginErrors.value.password = '请输入密码'
    return
  }
  if (loginForm.password.length < 6) {
    loginErrors.value.password = '密码长度至少6位'
    return
  }

  const success = userStore.login(loginForm.username, loginForm.password)
  if (success) {
    showToast({ message: '登录成功', icon: 'success' })
    const redirect = route.query.redirect || '/profile'
    router.replace(redirect)
  } else {
    showToast('用户名或密码错误')
  }
}

const handleRegister = () => {
  registerErrors.value = {}
  if (!registerForm.username) {
    registerErrors.value.username = '请输入用户名'
    return
  }
  if (registerForm.username.length < 3) {
    registerErrors.value.username = '用户名长度至少3位'
    return
  }
  if (!registerForm.phone) {
    registerErrors.value.phone = '请输入手机号'
    return
  }
  if (!validatePhone(registerForm.phone)) {
    registerErrors.value.phone = '手机号格式不正确'
    return
  }
  if (!registerForm.password) {
    registerErrors.value.password = '请输入密码'
    return
  }
  if (registerForm.password.length < 6) {
    registerErrors.value.password = '密码长度至少6位'
    return
  }
  if (registerForm.password !== registerForm.confirmPassword) {
    registerErrors.value.confirmPassword = '两次密码不一致'
    return
  }

  const success = userStore.register({
    username: registerForm.username,
    phone: registerForm.phone,
    password: registerForm.password
  })

  if (success) {
    showToast({ message: '注册成功，已自动登录', icon: 'success' })
    router.replace('/profile')
  } else {
    showToast('用户名已存在')
  }
}

const goBack = () => {
  router.back()
}

const goHome = () => {
  router.push('/')
}
</script>

<template>
  <div class="login-page">
    <!-- 顶部 -->
    <div class="login-header">
      <div class="nav-back" @click="goBack">
        <van-icon name="arrow-left" size="20" />
      </div>
      <span class="header-title">账户中心</span>
    </div>

    <!-- Logo区 -->
    <div class="logo-section">
      <div class="logo-circle">
        <span class="logo-emoji">🛍️</span>
      </div>
      <h1 class="logo-title">时尚商城</h1>
      <p class="logo-subtitle">登录享受更多会员特权</p>
    </div>

    <!-- 切换Tab -->
    <div class="tab-bar">
      <div 
        :class="['tab-item', { active: activeTab === 'login' }]"
        @click="activeTab = 'login'"
      >登录</div>
      <div 
        :class="['tab-item', { active: activeTab === 'register' }]"
        @click="activeTab = 'register'"
      >注册</div>
    </div>

    <!-- 登录表单 -->
    <div v-if="activeTab === 'login'" class="form-section">
      <div class="form-item">
        <span class="form-label">用户名</span>
        <input
          v-model="loginForm.username"
          class="form-input"
          placeholder="请输入用户名"
        />
        <div v-if="loginErrors.username" class="error-msg">{{ loginErrors.username }}</div>
      </div>

      <div class="form-item">
        <span class="form-label">密码</span>
        <input
          v-model="loginForm.password"
          type="password"
          class="form-input"
          placeholder="请输入密码"
        />
        <div v-if="loginErrors.password" class="error-msg">{{ loginErrors.password }}</div>
      </div>

      <button class="submit-btn" @click="handleLogin">登 录</button>

      <div class="form-tips">
        <span>测试账号：admin / 123456</span>
      </div>
    </div>

    <!-- 注册表单 -->
    <div v-else class="form-section">
      <div class="form-item">
        <span class="form-label">用户名</span>
        <input
          v-model="registerForm.username"
          class="form-input"
          placeholder="3-20个字符"
        />
        <div v-if="registerErrors.username" class="error-msg">{{ registerErrors.username }}</div>
      </div>

      <div class="form-item">
        <span class="form-label">手机号</span>
        <input
          v-model="registerForm.phone"
          class="form-input"
          placeholder="请输入11位手机号"
        />
        <div v-if="registerErrors.phone" class="error-msg">{{ registerErrors.phone }}</div>
      </div>

      <div class="form-item">
        <span class="form-label">密码</span>
        <input
          v-model="registerForm.password"
          type="password"
          class="form-input"
          placeholder="6-20位密码"
        />
        <div v-if="registerErrors.password" class="error-msg">{{ registerErrors.password }}</div>
      </div>

      <div class="form-item">
        <span class="form-label">确认密码</span>
        <input
          v-model="registerForm.confirmPassword"
          type="password"
          class="form-input"
          placeholder="再次输入密码"
        />
        <div v-if="registerErrors.confirmPassword" class="error-msg">{{ registerErrors.confirmPassword }}</div>
      </div>

      <button class="submit-btn" @click="handleRegister">注 册</button>
    </div>

    <!-- 底部协议 -->
    <div class="agreement">
      登录/注册即代表同意《用户协议》和《隐私政策》
    </div>

    <!-- 返回首页 -->
    <div class="home-link" @click="goHome">
      <van-icon name="wap-home-o" /> 先逛逛
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  padding-bottom: 30px;
}

.login-header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  color: #fff;
}

.nav-back {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
}

.header-title {
  flex: 1;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  margin-right: 36px;
}

/* Logo */
.logo-section {
  text-align: center;
  padding: 20px 0 30px;
  color: #fff;
}

.logo-circle {
  width: 80px;
  height: 80px;
  margin: 0 auto 15px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.logo-emoji {
  font-size: 40px;
}

.logo-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px 0;
  letter-spacing: 4px;
}

.logo-subtitle {
  font-size: 13px;
  margin: 0;
  opacity: 0.9;
}

/* Tab */
.tab-bar {
  display: flex;
  background: #fff;
  margin: 0 20px;
  border-radius: 12px 12px 0 0;
  overflow: hidden;
}

.tab-item {
  flex: 1;
  padding: 14px 0;
  text-align: center;
  font-size: 15px;
  color: #666;
  cursor: pointer;
  position: relative;
  transition: all 0.3s;
}

.tab-item.active {
  color: #667eea;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 3px;
  background: #667eea;
  border-radius: 2px;
}

/* 表单 */
.form-section {
  background: #fff;
  margin: 0 20px;
  padding: 25px 20px;
  border-radius: 0 0 12px 12px;
}

.form-item {
  margin-bottom: 18px;
}

.form-label {
  display: block;
  font-size: 13px;
  color: #666;
  margin-bottom: 6px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  background: #fafafa;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #667eea;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.error-msg {
  font-size: 12px;
  color: #ee0a24;
  margin-top: 5px;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border: none;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 4px;
  margin-top: 10px;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
  transition: all 0.3s;
}

.submit-btn:active {
  transform: scale(0.98);
}

.form-tips {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin-top: 15px;
}

/* 协议 */
.agreement {
  text-align: center;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 20px;
}

.home-link {
  text-align: center;
  color: #fff;
  font-size: 14px;
  margin-top: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
}
</style>
