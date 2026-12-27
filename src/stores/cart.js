import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([
    { id: 1, name: '商品A', price: 99.0, quantity: 1 },
    { id: 2, name: '商品B', price: 59.5, quantity: 2 },
    { id: 3, name: '商品C', price: 128.0, quantity: 1 }
  ])

  const totalCount = computed(() => {
    return cartList.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return cartList.value
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toFixed(2)
  })

  const addToCart = (product) => {
    const exist = cartList.value.find(item => item.id === product.id)
    if (exist) {
      exist.quantity++
    } else {
      cartList.value.push({ ...product, quantity: 1 })
    }
  }

  const increase = (id) => {
    const item = cartList.value.find(item => item.id === id)
    if (item) item.quantity++
  }

  const decrease = (id) => {
    const item = cartList.value.find(item => item.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
    } else {
      cartList.value = cartList.value.filter(item => item.id !== id)
    }
  }

  const removeItem = (id) => {
    cartList.value = cartList.value.filter(item => item.id !== id)
  }

  return {
    cartList,
    totalCount,
    totalPrice,
    addToCart,
    increase,
    decrease,
    removeItem
  }
})
