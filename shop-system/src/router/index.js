import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const routes = [
  {
    path: '/',
    name: 'layout',
    component: () => import('../layout/Layout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'home',
        component: () => import('../views/Home.vue')
      },
      {
        path: 'category',
        name: 'category',
        component: () => import('../views/Category.vue')
      },
      {
        path: 'product',
        name: 'product',
        component: () => import('../views/Product.vue')
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('../views/Profile.vue')
      },
      {
        path: 'order',
        name: 'order',
        component: () => import('../views/Order.vue')
      },
      {
        path: 'order-detail',
        name: 'orderDetail',
        component: () => import('../views/OrderDetail.vue')
      },
      {
        path: 'review',
        name: 'review',
        component: () => import('../views/Review.vue')
      },
      {
        path: 'aftersale',
        name: 'aftersale',
        component: () => import('../views/Aftersale.vue')
      },
      {
        path: 'service',
        name: 'service',
        component: () => import('../views/Service.vue')
      },
      {
        path: 'report',
        name: 'report',
        component: () => import('../views/Report.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue')
  }
]

// 重要：使用 Hash 模式，适配子路径部署，不会有刷新404问题
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.path !== '/login' && !userStore.isLogin) {
    next('/login')
  } else {
    next()
  }
})

export default router
