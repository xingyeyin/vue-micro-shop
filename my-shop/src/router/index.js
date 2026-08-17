import { createRouter, createWebHashHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const Home = () => import('../views/Home.vue')
const Category = () => import('../views/Category.vue')
const Detail = () => import('../views/Detail.vue')
const Message = () => import('../views/Message.vue')
const Cart = () => import('../views/Cart.vue')
const Profile = () => import('../views/Profile.vue')
const Chat = () => import('../views/Chat.vue')
const Points = () => import('../views/Points.vue')
const Coupons = () => import('../views/Coupons.vue')
const Vip = () => import('../views/Vip.vue')
const AllGoods = () => import('../views/AllGoods.vue')
const Login = () => import('../views/Login.vue')
const Orders = () => import('../views/Orders.vue')
const OrderDetail = () => import('../views/OrderDetail.vue')
const Address = () => import('../views/Address.vue')
const Settings = () => import('../views/Settings.vue')
const Review = () => import('../views/Review.vue')
const AftersaleApply = () => import('../views/AftersaleApply.vue')
const AftersaleList = () => import('../views/AftersaleList.vue')
const AftersaleDetail = () => import('../views/AftersaleDetail.vue')

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/category', name: 'category', component: Category },
  { path: '/detail/:id', name: 'detail', component: Detail },
  { path: '/message', name: 'message', component: Message },
  { path: '/cart', name: 'cart', component: Cart },
  { path: '/profile', name: 'profile', component: Profile },
  { path: '/chat/:id', name: 'chat', component: Chat, meta: { requireAuth: true } },
  { path: '/points', name: 'points', component: Points, meta: { requireAuth: true } },
  { path: '/coupons', name: 'coupons', component: Coupons, meta: { requireAuth: true } },
  { path: '/vip', name: 'vip', component: Vip, meta: { requireAuth: true } },
  { path: '/all-goods/:id', name: 'allGoods', component: AllGoods },
  { path: '/login', name: 'login', component: Login },
  { path: '/orders', name: 'orders', component: Orders, meta: { requireAuth: true } },
  { path: '/order/detail/:orderId', name: 'orderDetail', component: OrderDetail, meta: { requireAuth: true } },
  { path: '/address', name: 'address', component: Address, meta: { requireAuth: true } },
  { path: '/settings', name: 'settings', component: Settings, meta: { requireAuth: true } },
  { path: '/review', name: 'review', component: Review, meta: { requireAuth: true } },
  { path: '/aftersale/apply', name: 'aftersaleApply', component: AftersaleApply, meta: { requireAuth: true } },
  { path: '/aftersale/list', name: 'aftersaleList', component: AftersaleList, meta: { requireAuth: true } },
  { path: '/aftersale/detail/:id', name: 'aftersaleDetail', component: AftersaleDetail, meta: { requireAuth: true } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.meta.requireAuth && !userStore.isLogin) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
