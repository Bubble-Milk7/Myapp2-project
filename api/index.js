const express = require('express')
const app = express()
const mysql = require('mysql2')

// อนุญาตให้รับส่งข้อมูลแบบ JSON
app.use(express.json())

// สร้างการเชื่อมต่อฐานข้อมูล
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'my_shop_db', // ใช้ชื่อตามที่คุณแก้มาล่าสุดถูกต้องแล้วครับ
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// ------------------------------
// API 1: ดึงข้อมูลสินค้าทั้งหมด
// ------------------------------
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ products: results });
  });
});

// ------------------------------
// API 2: ดึงข้อมูลในตะกร้า (Cart)
// ------------------------------
app.get('/cart', (req, res) => {
  // ใช้ JOIN เพื่อดึงชื่อและราคาสินค้ามาจากตาราง products ด้วย
  const sql = `
    SELECT cart_items.id, cart_items.quantity, products.name, products.price, products.image_url 
    FROM cart_items 
    JOIN products ON cart_items.product_id = products.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ cartItems: results });
  });
});

// ------------------------------
// API 3: เพิ่มสินค้าลงตะกร้า
// ------------------------------
app.post('/cart', (req, res) => {
  const { product_id, quantity } = req.body;
  const sql = 'INSERT INTO cart_items (product_id, quantity) VALUES (?, ?)';
  
  db.query(sql, [product_id, quantity || 1], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'เพิ่มลงตะกร้าสำเร็จ!', id: result.insertId });
  });
});

// ------------------------------
// API 4: ลบสินค้าออกจากตะกร้า
// ------------------------------
app.delete('/cart/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM cart_items WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'ลบสินค้าเรียบร้อย' });
  });
});
// API 5: สั่งซื้อสินค้า (Checkout) -> ล้างตะกร้าทั้งหมด
app.post('/checkout', (req, res) => {
  // ในระบบจริง: ตรงนี้จะมีการบันทึกลงตาราง orders ก่อน
  // แต่สำหรับตอนนี้ เราจะล้างตะกร้าเลย
  db.query('DELETE FROM cart_items', (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ' });
  });
});
// ส่งออก Module ให้ Nuxt
module.exports = {
  path: '/api',
  handler: app
}