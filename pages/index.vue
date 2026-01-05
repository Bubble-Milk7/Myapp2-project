<template>
  <div>
    <v-carousel
      cycle
      height="400"
      hide-delimiter-background
      show-arrows-on-hover
      class="mb-10"
    >
      <v-carousel-item src="https://placehold.co/1920x600/2196F3/FFFFFF?text=Promotion+Big+Sale!"></v-carousel-item>
      <v-carousel-item src="https://placehold.co/1920x600/4CAF50/FFFFFF?text=New+Arrivals"></v-carousel-item>
    </v-carousel>

    <v-container>
      <div class="d-flex align-center mb-6">
        <h2 class="text-h4 font-weight-bold grey--text text--darken-3 mr-auto">
          สินค้าแนะนำ
        </h2>
        <v-btn text color="primary">ดูทั้งหมด <v-icon right>mdi-chevron-right</v-icon></v-btn>
      </div>
      
      <div v-if="$fetchState.pending" class="text-center my-10">
        <v-progress-circular indeterminate color="primary"></v-progress-circular>
      </div>
      <div v-else-if="$fetchState.error" class="text-center red--text my-10">
        Error loading products.
      </div>

      <v-row v-else>
        <v-col
          v-for="(product, index) in products"
          :key="product.id"
          cols="12" sm="6" md="4" lg="3"
        >
          <v-card hover outlined class="rounded-lg overflow-hidden mx-auto" height="100%">
            <div class="position-relative">
              <v-chip
                v-if="index === 0"
                color="red"
                text-color="white"
                small
                class="ma-2 font-weight-bold"
                style="position: absolute; top: 0; left: 0; z-index: 1;"
              >
                SALE -20%
              </v-chip>

              <v-img
                :src="product.image_url"
                height="220px"
                class="white--text align-end"
              >
                 <template v-slot:placeholder>
                    <v-row class="fill-height ma-0" align="center" justify="center">
                      <v-progress-circular indeterminate color="grey lighten-5"></v-progress-circular>
                    </v-row>
                 </template>
              </v-img>
            </div>

            <v-card-text class="pt-4">
              <div class="text-h6 font-weight-medium text-truncate black--text mb-1">
                {{ product.name }}
              </div>
              <div class="text-caption grey--text text-truncate mb-2">
                {{ product.description }}
              </div>
              
              <div class="d-flex align-center mb-3">
                <v-rating
                  :value="4.5"
                  color="amber"
                  dense
                  half-increments
                  readonly
                  size="14"
                ></v-rating>
                <span class="grey--text text-caption ml-1">(24 รีวิว)</span>
              </div>

              <v-divider class="mb-3"></v-divider>

              <div class="d-flex align-center justify-space-between">
                <div>
                   <div v-if="index === 0" class="text-caption text-decoration-line-through grey--text">
                    ฿{{ (product.price * 1.2).toFixed(0) }}
                  </div>
                  <div class="text-h6 font-weight-bold primary--text">
                    ฿{{ product.price.toLocaleString() }}
                  </div>
                </div>

                <v-btn color="primary" elevation="2" rounded small @click="addToCart(product)">
                  <v-icon left small>mdi-cart-plus</v-icon>
                  ใส่ตะกร้า
                </v-btn>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: 'IndexPage',
  data() {
    return {
      products: []
    }
  },
  async fetch() {
    try {
      const response = await this.$axios.$get('/api/products')
      this.products = response.products
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  },
  methods: {
    async addToCart(item) {
      try {
        await this.$axios.$post('/api/cart', {
          product_id: item.id,
          quantity: 1
        })
        // เปลี่ยนจาก Alert เป็น Snackbar (ถ้ามีเวลา) หรือใช้ Alert แบบเดิมไปก่อน
        alert(`เพิ่ม ${item.name} ลงตะกร้าเรียบร้อย!`)
      } catch (error) {
        console.error('Error adding to cart:', error)
        alert('เกิดข้อผิดพลาด ไม่สามารถเพิ่มลงตะกร้าได้')
      }
    }
  }
}
</script>

<style scoped>
/* เพิ่ม CSS เล็กน้อยเพื่อให้จัดวางป้าย Sale ได้ */
.position-relative {
  position: relative;
}
</style>