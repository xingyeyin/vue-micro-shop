import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref([])

  const totalPrice = computed(() => {
    return cartItems.value.reduce((sum, item) => {
      if (item.checked) {
        return sum + item.price * item.count
      }
      return sum
    }, 0)
  })

  const totalCount = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.count, 0)
  })

  const checkedCount = computed(() => {
    return cartItems.value.reduce((sum, item) => {
      if (item.checked) return sum + item.count
      return sum
    }, 0)
  })

  const addToCart = (product) => {
    const existing = cartItems.value.find(item => item.id === product.id)
    if (existing) {
      existing.count++
    } else {
      cartItems.value.push({
        ...product,
        count: 1,
        checked: true
      })
    }
  }

  const removeFromCart = (id) => {
    const index = cartItems.value.findIndex(item => item.id === id)
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  const updateCount = (id, count) => {
    const item = cartItems.value.find(item => item.id === id)
    if (item) {
      item.count = count
    }
  }

  const toggleChecked = (id) => {
    const item = cartItems.value.find(item => item.id === id)
    if (item) {
      item.checked = !item.checked
    }
  }

  const toggleAll = (checked) => {
    cartItems.value.forEach(item => {
      item.checked = checked
    })
  }

  const clearCart = () => {
    cartItems.value = []
  }

  // 选中的优惠券
  const selectedCoupon = ref(null)

  // 抵扣后总价
  const finalPrice = computed(() => {
    if (selectedCoupon.value && totalPrice.value >= selectedCoupon.value.condition) {
      return Math.max(0, totalPrice.value - selectedCoupon.value.amount)
    }
    return totalPrice.value
  })

  // 选择优惠券
  const setCoupon = (coupon) => {
    selectedCoupon.value = coupon
  }

  // 清除优惠券
  const clearCoupon = () => {
    selectedCoupon.value = null
  }

  return {
    cartItems,
    totalPrice,
    totalCount,
    checkedCount,
    selectedCoupon,
    finalPrice,
    addToCart,
    removeFromCart,
    updateCount,
    toggleChecked,
    toggleAll,
    clearCart,
    setCoupon,
    clearCoupon
  }
})
