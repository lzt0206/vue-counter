<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const products = [
  { id: 1, name: '商品A', price: 99.0 },
  { id: 2, name: '商品B', price: 59.5 },
  { id: 3, name: '商品C', price: 128.0 }
]
</script>

<template>
  <div class="home">
    <h2>首页</h2>

    <div class="cart-count">
      购物车数量：{{ cart.totalCount }} 件
    </div>

    <div class="product-list">
      <div v-for="product in products" :key="product.id" class="product">
        <span>{{ product.name }} - ￥{{ product.price.toFixed(2) }}</span>
        <button @click="cart.addToCart(product)">加入购物车</button>
      </div>
    </div>

    <router-link to="/cart" class="go-cart">查看购物车</router-link>
  </div>
</template>

<style scoped>
.home {
  width: 800px;
  margin: 30px auto;
}

.cart-count {
  font-size: 18px;
  margin-bottom: 20px;
}

.product {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.go-cart {
  display: inline-block;
  margin-top: 20px;
}
</style>
