<template>
  <v-container>
    <h1 class="my-5 primary--text font-weight-bold">
      <v-icon large color="primary" class="mr-2">mdi-cart</v-icon>
      ตะกร้าสินค้าของฉัน
    </h1>

    <div v-if="$fetchState.pending" class="text-center py-10">
      <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
      <p class="mt-3 grey--text">กำลังเช็คสต็อก...</p>
    </div>

    <div v-else-if="cartItems.length === 0" class="text-center py-15">
      <v-icon size="120" color="grey lighten-3">mdi-cart-outline</v-icon>
      <h2 class="grey--text text--darken-1 mt-4">ไม่มีสินค้าในตะกร้า</h2>
      <p class="grey--text">ออกไปช้อปปิ้งกันเถอะ!</p>
      <v-btn to="/" color="primary" large rounded elevation="2" class="mt-4 px-8">
        เลือกสินค้า
      </v-btn>
    </div>

    <v-row v-else>
      <v-col cols="12" md="8">
        <v-card outlined class="mb-3" v-for="item in cartItems" :key="item.id">
          <div class="d-flex align-center pa-3">
            <v-avatar tile size="100" class="rounded mr-4">
              <v-img :src="item.image_url"></v-img>
            </v-avatar>
            
            <div class="flex-grow-1">
              <div class="text-h6 font-weight-bold">{{ item.name }}</div>
              <div class="subtitle-2 grey--text">{{ item.description }}</div>
              <div class="primary--text font-weight-bold mt-1">
                ฿{{ item.price.toLocaleString() }} x {{ item.quantity }}
              </div>
            </div>

            <v-btn icon color="grey" @click="removeItem(item.id)">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card outlined class="pa-6 rounded-lg" elevation="2">
          <h2 class="text-h5 font-weight-bold mb-4">สรุปคำสั่งซื้อ</h2>
          
          <div class="d-flex justify-space-between mb-2">
            <span class="grey--text">จำนวนสินค้า</span>
            <span>{{ cartItems.length }} รายการ</span>
          </div>
          
          <div class="d-flex justify-space-between mb-2">
            <span class="grey--text">ค่าจัดส่ง</span>
            <span class="green--text">ฟรี</span>
          </div>

          <v-divider class="my-4"></v-divider>

          <div class="d-flex justify-space-between text-h5 font-weight-bold mb-6">
            <span>ยอดรวมสุทธิ</span>
            <span class="primary--text">฿{{ totalPrice.toLocaleString() }}</span>
          </div>

          <v-btn 
            block 
            color="success" 
            x-large 
            rounded 
            elevation="3"
            @click="checkoutDialog = true"
          >
            <v-icon left>mdi-credit-card-check</v-icon>
            ชำระเงินทันที
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <v-dialog v-model="checkoutDialog" max-width="400">
      <v-card class="text-center pa-5">
        <v-icon size="80" color="success" class="mb-4">mdi-check-circle-outline</v-icon>
        <h2 class="headline font-weight-bold mb-2">ยืนยันการชำระเงิน?</h2>
        <p class="grey--text">ยอดเงินทั้งหมด ฿{{ totalPrice.toLocaleString() }}</p>
        
        <v-card-actions class="justify-center">
          <v-btn text color="grey" @click="checkoutDialog = false">ยกเลิก</v-btn>
          <v-btn color="success" elevation="0" @click="confirmCheckout" :loading="processing">
            ยืนยัน
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="successDialog" max-width="400">
      <v-card class="text-center pa-8">
        <v-icon size="100" color="green accent-3" class="mb-4 animate__animated animate__bounceIn">mdi-gift-open</v-icon>
        <h2 class="text-h4 font-weight-bold green--text">ขอบคุณครับ!</h2>
        <p class="subtitle-1 mt-2">คำสั่งซื้อของคุณสำเร็จเรียบร้อย</p>
        <v-btn color="primary" rounded outlined class="mt-4" to="/" @click="successDialog = false">
          กลับไปหน้าแรก
        </v-btn>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script>
export default {
  data() {
    return {
      cartItems: [],
      checkoutDialog: false, // ควบคุมหน้าต่างยืนยัน
      successDialog: false,  // ควบคุมหน้าต่างสำเร็จ
      processing: false      // หมุนๆ ตรงปุ่ม
    }
  },
  async fetch() {
    await this.loadCart()
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    }
  },
  methods: {
    async loadCart() {
      const response = await this.$axios.$get('/api/cart')
      this.cartItems = response.cartItems
    },
    async removeItem(id) {
      if(!confirm('ลบสินค้านี้ออกจากตะกร้า?')) return;
      await this.$axios.$delete(`/api/cart/${id}`)
      this.loadCart() // โหลดข้อมูลใหม่
    },
    async confirmCheckout() {
      this.processing = true // เริ่มหมุน
      try {
        // ยิง API สั่งซื้อ (ล้างตะกร้า)
        await this.$axios.$post('/api/checkout')
        
        // จำลองความหน่วงนิดหน่อยให้ดูสมจริง (1 วินาที)
        setTimeout(() => {
          this.processing = false
          this.checkoutDialog = false
          this.cartItems = [] // เคลียร์หน้าจอ
          this.successDialog = true // โชว์หน้าขอบคุณ
        }, 1000)

      } catch (error) {
        alert('เกิดข้อผิดพลาด: ' + error.message)
        this.processing = false
      }
    }
  }
}
</script>