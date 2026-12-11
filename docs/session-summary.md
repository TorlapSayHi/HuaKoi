# Session Summary — HuaKoi Project

**วันที่อัปเดต:** 2026-12-11  
**Branch ปัจจุบัน:** `develop`  
**อุปกรณ์เป้าหมาย:** HUAWEI Watch Fit 4 Pro + มือถือ Android (vivo X300)

---

## 1. เป้าหมายที่กำลังทำ (What We Are Building)
สร้าง Desktop Web Dashboard ชื่อ **HuaKoi** (แรงบันดาลใจจาก Garmin Connect / Strava / Huawei Health ในโทน Dark Mode) สำหรับดึงข้อมูลสุขภาพและการออกกำลังกายจาก **Huawei Health Kit Cloud REST API v2** แบบ Stateless (ไม่ใช้ Database และไม่มี hardcoded fallback/mock data)

### Tech Stack & โครงสร้างโปรเจกต์
- **Frontend (`frontend/`):** Angular 20 (Dark Mode Desktop UI + SVG Charts + Leaflet / OpenStreetMap)
- **Backend (`backend/`):** NestJS 12 (Stateless OAuth 2.0 + Health Kit v2 API Proxy ผ่าน HTTP-only cookies)
- **Root Files:** `.env`, `.env.example`, `.gitignore`, `Taskfile.yml`, `README.md`, `huawei-developer-console-guide.md`

---

## 2. สิ่งที่ทำเสร็จแล้ว (Completed)

1. **สำรวจและทำคู่มือ HUAWEI Developer Console:**
   - แกะโครงสร้างเมนูและบริการทั้งหมดใน Huawei Developer Console พร้อมแนบ User Manual ทางการไว้ที่ `huawei-developer-console-guide.md`
   - กดยอมรับ Agreement ที่ไม่เกี่ยวกับการเงินเรียบร้อยแล้ว ได้แก่: `HUAWEI ID`, `HUAWEI HiAI`, `Health Service Kit` (4 ฉบับ), `Wear Engine`, และ `HarmonyOS Development Agreement`
   - *(ยังไม่เปิดใช้งาน `Merchant Service`, `Credited`, `HUAWEI IAP`, `Publisher Service` เพราะเกี่ยวกับการเงิน/ภาษี/บัญชีธนาคาร)*

2. **สร้างโปรเจกต์ HuaKoi (Backend + Frontend + Taskfile):**
   - **Backend (`backend/`):**
     - ระบบ OAuth 2.0 (`/api/auth/status`, `/api/auth/login`, `/api/auth/callback`, `/api/auth/refresh`, `/api/auth/logout`)
     - ระบบดึงข้อมูลสุขภาพ (`/api/health/overview`, `/api/health/workouts`, `/api/health/workouts/:id`, `/api/health/heart-rate`, `/api/health/sleep`)
     - จัดการ Scope `403` แบบแยกส่วน (ถ้า Scope ไหนไม่ได้รับอนุญาต จะส่ง `available: false` ให้ UI แสดงสถานะแทนการล้มทั้งหน้า)
   - **Frontend (`frontend/`):**
     - หน้า `Overview` (Steps, Calories, Distance, Sleep, HR Chart, Recent Workouts)
     - หน้า `Workouts` และ `Workout Detail` (แผนที่ GPS ด้วย Leaflet, Pace Splits, กราฟ HR / Cadence / Speed)
     - หน้า `Heart Rate` (กราฟ 24 ชม. + Min/Max/Avg/Latest)
     - หน้า `Sleep` (ระยะเวลาการนอน + Sleep Stages Timeline)
   - **ตรวจสอบ Build:** รัน `task build` (`nest build` + `ng build`) ผ่านสมบูรณ์ทั้งคู่

3. **ตั้งค่า Git & Environment:**
   - สร้าง `.gitignore` ป้องกัน `.env`, `node_modules/`, `dist/`, `.angular/` เรียบร้อย

---

## 3. จุดที่ทำถึงตอนนี้ & ปัญหาที่ติดอยู่ (Current Status & Blockers)

1. **การขอสิทธิ์ Health Service Kit (Step 2 — Submit application information):**
   - สร้าง Project (`HuaKoi`) + OAuth 2.0 Client ID และผูก `HUAWEI ID` เรียบร้อยแล้ว
   - เลือก `Product Type: Server-to-Server App` และเลือก Scope พื้นฐาน (`Step`, `Distance`, `Calories`, `Activity record`, `Heart rate`, `Sleep`, `Historical Data: One month`) แล้ว
   - **ติดอยู่ที่ Step 2** ซึ่งบังคับให้เตรียมเอกสารและลิงก์ก่อนส่ง:
     - **เอกสาร (`Excel Example` / `Pdf Example`):** ต้องกรอกรายละเอียดแอปและภาพหน้าจอจำลอง UI ของ `HuaKoi` เพื่ออัปโหลด (< 10 MB)
     - **Privacy Policy URL & User Agreement URL:** ต้องใส่ลิงก์ที่เปิดจากภายนอกได้ (เช่น ไฟล์ใน GitHub Repo / GitHub Pages)
2. **ข้อจำกัดของบัญชี `Individual`:**
   - บัญชีบุคคลธรรมดาขอได้เฉพาะข้อมูลพื้นฐาน (Steps, Distance, Calories, Workout, Basic HR, Sleep)
   - ข้อมูลขั้นสูง เช่น `SpO2`, `Blood Pressure`, `Blood Glucose`, `ECG` ไม่เปิดให้บัญชี Individual
3. **ค่า `.env` ในเครื่อง:**
   - ยังต้องนำ `HUAWEI_CLIENT_ID` และ `HUAWEI_CLIENT_SECRET` มาใส่ใน `.env` ก่อนรันทดสอบเชื่อมต่อจริง

---

## 4. ขั้นตอนถัดไป (Next Steps)

1. Push โค้ดขึ้น branch `develop`
2. สร้างไฟล์ `PRIVACY_POLICY.md` และ `USER_AGREEMENT.md` (หรือขึ้น GitHub Pages) เพื่อนำ URL ไปกรอกใน Step 2 ของ Health Service Kit
3. กรอกไฟล์ `Excel Example` ของ Huawei พร้อมแนบภาพหน้าจอ UI ของ `HuaKoi` แล้วกด Submit เพื่อรับสิทธิ์ทดสอบ (Test rights)
4. ใส่ `HUAWEI_CLIENT_ID` และ `HUAWEI_CLIENT_SECRET` ใน `.env` ตั้ง Callback URL เป็น `http://localhost:3000/api/auth/callback` แล้วรัน `task dev` ทดสอบดึงข้อมูลจริงจาก `HUAWEI Watch Fit 4 Pro`
