<template>
  <v-app style="background-color: #f5f5f5;"> <v-app-bar
      fixed
      app
      color="white"
      elevate-on-scroll
      height="70"
    >
      <div class="d-flex align-center mr-5">
        <v-icon color="primary" size="36" class="mr-2">mdi-shopping</v-icon>
        <span class="primary--text font-weight-black text-h5">MySHOP</span>
      </div>

      <v-spacer />

      <v-text-field
        dense
        outlined
        rounded
        hide-details
        placeholder="ค้นหาสินค้า..."
        prepend-inner-icon="mdi-magnify"
        class="hidden-sm-and-down mr-3"
        style="max-width: 400px;"
      ></v-text-field>
      
      <v-btn icon color="grey darken-1">
        <v-icon>mdi-account-outline</v-icon>
      </v-btn>

      <v-btn icon color="grey darken-1">
        <v-icon>mdi-heart-outline</v-icon>
      </v-btn>

      <v-btn icon to="/cart" class="ml-2">
        <v-badge color="red" content="3" overlap> <v-icon color="primary">mdi-cart-outline</v-icon>
        </v-badge>
      </v-btn>
    </v-app-bar>

    <v-main>
      <Nuxt />
    </v-main>

    <v-footer color="blue-grey darken-4" dark padless>
      <v-container>
        <v-row class="py-5">
          <v-col cols="12" md="4">
            <h3 class="text-h6 font-weight-bold mb-3">MySHOP</h3>
            <p class="caption">ร้านค้าออนไลน์อันดับ 1 แหล่งรวมสินค้าไอทีคุณภาพเยี่ยม ในราคาที่คุณจับต้องได้</p>
          </v-col>
          <v-col cols="6" md="4">
            <h3 class="subtitle-1 font-weight-bold mb-3">บริการลูกค้า</h3>
            <div class="d-flex flex-column caption">
              <a href="#" class="white--text text-decoration-none mb-1">วิธีการสั่งซื้อ</a>
              <a href="#" class="white--text text-decoration-none mb-1">การจัดส่งสินค้า</a>
              <a href="#" class="white--text text-decoration-none">การรับประกัน</a>
            </div>
          </v-col>
          <v-col cols="6" md="4">
            <h3 class="subtitle-1 font-weight-bold mb-3">ติดต่อเรา</h3>
             <div class="d-flex flex-column caption">
              <span class="mb-1"><v-icon small class="mr-1">mdi-phone</v-icon> 02-123-4567</span>
              <span><v-icon small class="mr-1">mdi-email</v-icon> support@myshop.com</span>
            </div>
          </v-col>
        </v-row>
        <v-divider></v-divider>
        <div class="text-center py-3 caption">
          &copy; {{ new Date().getFullYear() }} MySHOP. All rights reserved.
        </div>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  name: 'DefaultLayout'
  // ไม่ต้องใช้ drawer แล้วใน layout แบบนี้
}
</script>