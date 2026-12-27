<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <div class="cart">
    <h2>购物车</h2>

    <div v-if="cart.cartList.length === 0" class="empty">
      购物车为空
    </div>

    <table v-else class="cart-table">
      <thead>
        <tr>
          <th>商品名称</th>
          <th>单价</th>
          <th>数量</th>
          <th>小计</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cart.cartList" :key="item.id">
          <td>{{ item.name }}</td>
          <td>￥{{ item.price.toFixed(2) }}</td>
          <td>
            <button @click="cart.decrease(item.id)">-</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button @click="cart.increase(item.id)">+</button>
          </td>
          <td>￥{{ (item.price * item.quantity).toFixed(2) }}</td>
          <td>
            <button @click="cart.removeItem(item.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="total">
      商品总数：{{ cart.totalCount }} 件，总价：￥{{ cart.totalPrice }}
    </div>

    <router-link to="/" class="back-home">返回首页</router-link>
  </div>
</template>

<style scoped>
.cart {
  width: 800px;
  margin: 30px auto;
}

.cart-table {
  width: 100%;
  border-collapse: collapse;
}

.cart-table th,
.cart-table td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: center;
}

.quantity {
  display: inline-block;
  width: 40px;
}

.total {
  margin-top: 20px;
  font-size: 18px;
  font-weight: bold;
  text-align: right;
}

.empty {
  text-align: center;
  color: #999;
  margin: 50px 0;
}

.back-home {
  display: inline-block;
  margin-top: 20px;
}
</style>
