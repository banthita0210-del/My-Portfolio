# 🎓 Student Portfolio & Academic Performance System
### วิชา 01418214 Practicum in Software Development (Project 2025_02)

ระบบพอร์ตโฟลิโอข้อมูลนิสิตและระบบบันทึกผลการเรียน พร้อมการคำนวณเกรดเฉลี่ยแบบเรียลไทม์ (Full CRUD Application) พัฒนาด้วย **Vue.js 3** และเชื่อมต่อฐานข้อมูลจำลองด้วย **json-server**

---

## 🌟 ข้อมูลผู้จัดทำ (Developer Info)

- **ชื่อ-นามสกุล:** นางสาวบัณฑิตา เฉลิม (Banthita Chalerm)
- **รหัสนิสิต:** 6730200201
- **สาขาวิชา:** วิทยาการคอมพิวเตอร์ (Computer Science)
- **คณะ:** วิทยาศาสตร์ มหาวิทยาลัยเกษตรศาสตร์ (Faculty of Science, Kasetsart University)

---

## 🚀 ฟังก์ชันหลักของระบบ (Key Features)

### 1. 🏠 หน้าหลัก (Home Page)
- แสดงการ์ดแนะนำนิสิต (Showcase Card) ดีไซน์ล้ำสมัยแบบ Glassmorphism
- แสดงรูปถ่ายจริงของนิสิต พร้อมวงแหวนแสง Neon Halo และสถานะ Online
- ปุ่มลัดเข้าสู่หน้าเรซูเม่ (`EXPLORE RESUME`)

### 2. 👤 จัดการข้อมูลส่วนตัวนิสิต (Student Info CRUD)
- **Read:** แสดงรูปถ่ายตัวเอง (`assets/ban.jpg`), รหัสนิสิต, ชื่อ-นามสกุล, สาขา, โรงเรียนเดิม
- **Update:** มีปุ่ม `✎ แก้ไข` เพื่อเปิดฟอร์มแก้ไขข้อมูล และกด `💾 บันทึก` เพื่อส่งคำขอ `PATCH /students/:id` บันทึกลงฐานข้อมูล `data/db.json` ทันที

### 3. 📊 กราฟสรุปผลการเรียน (Academic Performance & GPA Analytics)
- **Circular Gauge (กราฟวงกลม SVG):** คำนวณและหมุนเส้นรอบวงสีทองตามสัดส่วนเกรดเฉลี่ยสะสม (GPA เต็ม 4.00) อัตโนมัติ
- แสดงตัวเลข GPA กลางวงกลม และจำนวน **หน่วยกิตสะสมรวม** ด้านล่าง
- อัปเดตตัวเลขและกราฟทันทีเมื่อมีการเพิ่ม/แก้ไข/ลบวิชา

### 4. 📚 จัดการรายวิชาเรียน (Subjects CRUD ครบ 100%)
- **Read (แสดงผล):** แสดงรายการวิชาที่ลงทะเบียนทั้งหมด (รหัสวิชา, ชื่อวิชา, หน่วยกิต, เกรด)
- **Create (เพิ่มวิชา):** กดปุ่ม `＋ เพิ่มวิชา` กรอกข้อมูล แล้วบันทึกด้วย `POST /subjects`
- **Update (แก้ไขวิชา):** กดไอคอน `✎` ในแถววิชานั้นๆ เพื่อแก้ไขข้อมูลแบบ Inline แล้วกดบันทึกด้วย `PATCH /subjects/:id`
- **Delete (ลบวิชา):** กดไอคอน `🗑` มีกล่องยืนยันการลบ แล้วลบออกจากฐานข้อมูลด้วย `DELETE /subjects/:id`
- ทุกขั้นตอนมี **Toast Notification** แจ้งเตือนสถานะการบันทึกอย่างชัดเจน

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนประกอบ | เทคโนโลยีที่เลือกใช้ | รายละเอียด |
|---|---|---|
| **Frontend Framework** | **Vue.js 3** | Composition API (`<script setup>`) |
| **Build Tool** | **Vite** | รวดเร็วและทันสมัย |
| **Routing** | **Vue Router 4** | จัดการเส้นทางหน้าเว็บ (`/` และ `/resume/:id`) |
| **Database & API** | **json-server** | ให้บริการ REST API ที่พอร์ต 3000 (`data/db.json`) |
| **Icon Set** | **Bootstrap Icons** | ไอคอนแสดงผลในหน้าเว็บ |
| **Styling** | **Custom CSS** | สไตล์ Dark & Gold Luxury, Responsive รองรับมือถือ |

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
Project2/
├── data/
│   └── db.json               # ฐานข้อมูลหลัก (นิสิต และ รายวิชา)
├── public/                   # Static assets สำหรับ Browser
├── src/
│   ├── assets/
│   │   ├── ban.jpg           # รูปถ่ายนิสิตจริง
│   │   └── main.css          # สไตล์หลักของระบบ
│   ├── components/
│   │   ├── MainMenu.vue      # เมนูด้านบน (Navbar)
│   │   ├── TheHome.vue       # หน้าแรก (Home Showcase)
│   │   └── StudentResume.vue # หน้ารายละเอียดนิสิต, ผลการเรียน และตาราง CRUD
│   ├── router/
│   │   └── index.js          # กำหนดเส้นทางหน้าเว็บ (Vue Router)
│   ├── services/
│   │   └── studentService.js # ฟังก์ชันเรียก REST API (GET, POST, PATCH, DELETE)
│   ├── App.vue               # Root Component
│   └── main.js               # จุดเริ่มต้นของแอปพลิเคชัน
├── index.html                # หน้า HTML หลัก
├── package.json              # กำหนด Dependencies และ Scripts
└── README.md                 # เอกสารอธิบายโปรเจกต์
```

---

## 💻 วิธีการติดตั้งและรันโปรเจกต์ (Getting Started)

### 1. ติดตั้ง Dependencies (ทำครั้งแรก)
เปิด Terminal ในโฟลเดอร์โปรเจกต์ แล้วพิมพ์:
```bash
npm install
```

### 2. เริ่มต้นรันระบบ (เปิด 2 Terminal)

#### **Terminal 1: รันฐานข้อมูล json-server (Port 3000)**
```bash
npm run server
```
> ระบบจะเปิด API ที่ `http://localhost:3000` และอ่าน/เขียนข้อมูลที่ไฟล์ `data/db.json`

#### **Terminal 2: รันหน้าเว็บ Vue.js (Port 5173)**
```bash
npm run dev
```
> เปิดเบราว์เซอร์ไปที่: **`http://localhost:5173`** เพื่อเริ่มใช้งานโปรแกรม

---

## 📋 ความสอดคล้องกับเกณฑ์การให้คะแนน

- [x] **การทำงาน CRUD (60%):** 
  - จัดการข้อมูลนิสิต (แก้ไข, บันทึกจริงผ่าน REST API)
  - จัดการรายวิชา (เพิ่ม, ลบ, แก้ไข, แสดงผล ครบถ้วน)
- [x] **การตกแต่งและจัดระเบียบ (20%):** 
  - จัด Layout สวยงาม แบ่ง 2 คอลัมน์ชัดเจน
  - ใช้งานสะดวก รองรับการแสดงผลบนทุกขนาดหน้าจอ (Responsive)
- [x] **ส่วนประกอบเพิ่มเติม (20%):** 
  - กราฟวงกลม SVG คำนวณเกรดเฉลี่ย (GPA) แบบไดนามิก
  - ระบบแจ้งเตือนผลการทำงาน (Toast Notification)
  - หน้า Home ดีไซน์ทันสมัย
