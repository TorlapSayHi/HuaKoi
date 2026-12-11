# คู่มือโครงสร้างและรายละเอียดทุกเมนูของ HUAWEI Developer Console (AI & Developer Reference)

เอกสารนี้ออกแบบให้เป็น **คู่มืออ้างอิงฉบับสมบูรณ์ (Detailed Reference)** สำหรับทั้งนักพัฒนาและ AI ตัวถัดไปที่เข้ามาอ่าน เพื่อเข้าใจโครงสร้างเมนู, URL ปลายทาง, องค์ประกอบ UI (ปุ่ม, แท็บ, ฟอร์ม, คอลัมน์ตาราง), สถานะ Agreement, ขั้นตอนการใช้งาน (User Manual), ความเชื่อมโยง/เงื่อนไขก่อนใช้งาน (Prerequisites) และตัวอย่างการประยุกต์ใช้จริงของทุกเมนูใน [HUAWEI Developer Console](https://developer.huawei.com/consumer/en/console/service)

> **บริบทของบัญชีที่สำรวจ (Snapshot วันที่ 2026-12-10):**
> - **ชื่อผู้ใช้ / HUAWEI ID:** `<REDACTED>`
> - **Developer ID:** `<REDACTED>`
> - **สถานะบัญชี:** `Verified` | **ประเภทบัญชี:** `Individual (unmodifiable)` | **Country/Region:** `Thailand`
> - **สถานะโปรเจกต์/การเงิน:** ยังไม่มี Project ใน AGC/API Services และ **ยังไม่ได้เปิดใช้งาน `Merchant Service`** (จงใจไม่กดยอมรับข้อตกลงทางการเงิน/ภาษี)
> - **อุปกรณ์เป้าหมายของผู้ใช้:** `HUAWEI Watch Fit 4 Pro` + มือถือ Android `vivo X300`

---

## สารบัญ

1. [แผนผังความเชื่อมโยงและเงื่อนไขก่อนใช้งาน (Prerequisites & Dependency Map)](#1-แผนผังความเชื่อมโยงและเงื่อนไขก่อนใช้งาน-prerequisites--dependency-map)
2. [แถบนำทางด้านบนและเครื่องมือส่วนกลาง (Top Bar & Global Controls)](#2-แถบนำทางด้านบนและเครื่องมือส่วนกลาง-top-bar--global-controls)
3. [เมนูแถบซ้าย: Ecosystem services](#3-เมนูแถบซ้าย-ecosystem-services)
4. [เมนูแถบซ้าย: Developer center](#4-เมนูแถบซ้าย-developer-center)
5. [เมนูแถบซ้าย: My accounts](#5-เมนูแถบซ้าย-my-accounts)
6. [เมนูแถบซ้าย: API services](#6-เมนูแถบซ้าย-api-services)
7. [รายละเอียดบริการทั้งหมดใน App services (20 บริการ)](#7-รายละเอียดบริการทั้งหมดใน-app-services-20-บริการ)
   - [7.1 Distribution and promotion (2 บริการ)](#71-distribution-and-promotion-2-บริการ)
   - [7.2 Monetize Service (1 บริการ)](#72-monetize-service-1-บริการ)
   - [7.3 Development (12 บริการ)](#73-development-12-บริการ)
   - [7.4 Grow & Operation Services (5 บริการ)](#74-grow--operation-services-5-บริการ)
8. [รายละเอียด Content services (HUAWEI Themes)](#8-รายละเอียด-content-services-huawei-themes)
9. [โครงสร้างภายใน AppGallery Connect (AGC)](#9-โครงสร้างภายใน-appgallery-connect-agc)
10. [แนวทางประยุกต์ใช้สำหรับ HUAWEI Watch Fit 4 Pro + vivo X300](#10-แนวทางประยุกต์ใช้สำหรับ-huawei-watch-fit-4-pro--vivo-x300)

---

## 1. แผนผังความเชื่อมโยงและเงื่อนไขก่อนใช้งาน (Prerequisites & Dependency Map)

เพื่อให้ AI หรือผู้พัฒนาเข้าใจลำดับการทำงานของ Huawei Developer Console โดยไม่หลงทาง:

1. **กลุ่มที่ใช้งานได้ทันที (ไม่ต้องมี Project, ไม่ต้องเปิด Merchant Service):**
   - `Profile`, `Messages`, `Agreements & statements`, `Team Account`, `Account Group`, `My reports`, `Privacy contact info`
   - บริการที่กดยอมรับ Agreement (ที่ไม่เกี่ยวกับการเงิน) เรียบร้อยแล้วในบัญชีนี้: `HUAWEI ID`, `HUAWEI HiAI`, `Health Service Kit`, `Wear Engine`, `HarmonyOS Development Agreement`
   - `AppGallery Connect` หน้าหลักและเมนูจัดการ (`Apps and atomic services`, `Analytics`, `Users and permissions`, `Certificates, app IDs, and profiles`, `Development and services`)
2. **กลุ่มที่ต้องสร้าง Project ใน AGC / API Services ก่อนจึงจะตั้งค่าได้:**
   - `Credentials`, `API Library`, `Scopes` (ภายใต้ `API services`)
   - บริการกลุ่ม Serverless & Growth ทั้งหมดใน `App services` (`Auth Service`, `Cloud Functions`, `Cloud Hosting`, `Cloud Storage`, `Cloud DB`, `Quality services`, `Operations services`, `A/B Testing`, `Remote Configuration`, `App Messaging`, `App Linking`)
   - **หมายเหตุ:** หากเชื่อมต่อ HMS Core (เช่น `HUAWEI ID`, `Health Service Kit`, `Push`) บนแอป Android ต้องสร้าง Keystore, ดึง **SHA-256 certificate fingerprint** แล้วนำไปใส่ที่ `AGC > My projects > Project settings > General information > App information`
3. **กลุ่มที่ติดเงื่อนไขทางการเงิน (ต้องเปิด `Merchant Service` ก่อน):**
   - `Credited` (`Settlements` / `Disputes`)
   - `HUAWEI IAP`
   - `Publisher Service` (`Petal Publisher Center`)
   - `HUAWEI Themes` **เฉพาะการอัปโหลดผลงานแบบเสียเงิน** (ผลงานฟรีส่งได้โดยไม่ต้องเปิด Merchant Service แต่ต้องกรอกข้อมูลส่วนตัวให้ครบ)

---

## 2. แถบนำทางด้านบนและเครื่องมือส่วนกลาง (Top Bar & Global Controls)

- **Brand Logo (ซ้ายบน):** โลโก้ HUAWEI ลิงก์กลับไปหน้า Portal หลัก `https://developer.huawei.com/consumer/en/`
- **Dropdown โปรไฟล์ผู้ใช้ (ขวาบน):**
  - **Me:** แสดงชื่อผู้ใช้, HUAWEI ID, และสถานะยืนยันตัวตน (`Verified`)
  - **My earnings:** ทางลัดไปหน้า `/console/account/newEarnings/settlement`
  - **Team Account:** ทางลัดไปหน้า `/console/setting/teamAccountInfoList`
  - **Console:** กลับหน้าหลัก Developer Console (`/console/service`)
  - **User center / Training center / My events / My tickets:** ศูนย์ผู้ใช้, ศูนย์อบรม, กิจกรรมของฉัน, และระบบ Ticket แจ้งปัญหา
  - **Sign out:** ออกจากระบบ
- **ตัวควบคุมฝั่งซ้าย/ขวาและส่วนท้าย:**
  - ปุ่ม **Collapse/Expand Sidebar** (`menu-switch` มุมซ้ายล่าง) ใช้ย่อ/ขยายแถบเมนูซ้าย
  - ปุ่ม **Intelligent Assistant** (`intelligentAssistant-btn` ลอยอยู่ขอบขวา) สำหรับถามตอบอัตโนมัติ
  - **Footer Links:** `Terms of Use`, `HUAWEI Developer privacy`, `HUAWEI Consumer privacy`, `Cookies` (`/consumer/en/devservice/cookie/`), `Open-Source Software Notice`, `Cookie settings`

---

## 3. เมนูแถบซ้าย: Ecosystem services

### 3.1 App services
- **URL:** `https://developer.huawei.com/consumer/en/console/service/AppService` (หน้าเริ่มต้นเมื่อเข้า `/console/service`)
- **โครงสร้างหน้า:** แสดงการ์ดบริการทั้งหมด **20 การ์ด** แบ่งเป็น 4 หมวดหมู่ (แต่ละการ์ดแสดงเฉพาะชื่อ + คำอธิบายสั้นๆ ไม่มีป้ายสถานะหรือปุ่ม Enable บนหน้า Grid ต้องคลิกเข้าไปที่การ์ดนั้นๆ)
- **ปุ่มไอคอนตารางสีฟ้า (4-square grid icon):** อยู่ข้างหัวข้อแต่ละหมวด เมื่อคลิกจะเปิดหน้าต่าง Preview แสดงการ์ดในหมวดนั้นๆ (ไม่มีเมนู Customize ซ่อนบริการอื่นเพิ่มเติม)
- **คู่มืออ้างอิง:** [Customizing the Console](https://developer.huawei.com/consumer/en/doc/overview/customizing-console-0000001072922716)

### 3.2 Content services
- **URL:** `https://developer.huawei.com/consumer/en/console/service/ThemeService`
- **โครงสร้างหน้า:** แสดงหมวด **Distribution and promotion** และการ์ด **HUAWEI Themes** (*"HUAWEI Themes service"*) ดูรายละเอียดเชิงลึกใน [หัวข้อที่ 8](#8-รายละเอียด-content-services-huawei-themes)

---

## 4. เมนูแถบซ้าย: Developer center

### 4.1 My reports
- **URL:** `https://developer.huawei.com/consumer/en/console/report/ReportService`
- **หน้าที่:** ศูนย์รวมรายงานสถิติ การใช้งาน และรายได้ของบริการต่างๆ
- **หมวดหมู่รายงานที่พบในหน้า:**
  - **App services:**
    - `PUSH Report` — สถิติการส่ง/การเปิดอ่าน Push Notification
    - `HUAWEI IAP` — รายการคำสั่งซื้อ In-App Purchase, คูปอง, เวลาชำระเงิน, และการคืนเงิน (Refund)
    - `Distribution analysis` — ยอดดาวน์โหลด, ติดตั้ง, ผู้ใช้ใหม่, อัตราการคงอยู่ (Retention) บน AppGallery
    - `Operations analysis` — สถิติการใช้งานเชิงปฏิบัติการและพฤติกรรมผู้ใช้
  - **Content services:**
    - `HUAWEI Themes` — ข้อมูล Theme ID, ราคา และยอดขายธีม/หน้าปัดนาฬิกา
- **วิธีใช้งาน (User Manual):** เลือกประเภทบริการ -> กรองตามแอป/ช่วงเวลา -> ตรวจสอบหรือดาวน์โหลดรายงานเพื่อกระทบยอดหรือวิเคราะห์ผล
- **ตัวอย่างการใช้งาน:** ดูยอดโหลด Watch Face ของ Fit 4 Pro หรือดูว่าแอปที่ปล่อยไปมีผู้ใช้งานต่อเนื่องกี่คน

### 4.2 Messages
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/mymessage`
- **หน้าที่:** กล่องรับข้อความแจ้งเตือนระบบจาก Huawei (เช่น ผลอนุมัติการยืนยันตัวตน, แจ้งเตือนนโยบาย)
- **องค์ประกอบ UI:** ตารางคอลัมน์ `Name`, `Received`, `Status`, `Operation` (มีปุ่ม `Delete`)

### 4.3 Profile
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/profile`
- **หน้าที่:** แสดงและจัดการข้อมูลโปรไฟล์นักพัฒนาและการยืนยันตัวตน (KYC)
- **องค์ประกอบ UI:**
  - **Account information:** `Status` (`Verified`), `Account type` (`Individual (unmodifiable)`), `Developer ID`
  - **Verification information:** Legal entity name, Developer name notice, `Country/Region` (`Thailand`), Address/Phone/Business email, และส่วนอัปโหลดเอกสารยืนยันตัวตน (`ID card + Bank document`, `Passport + Bank document`, `Other supporting documents + Bank document`)

### 4.4 Agreements & statements
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/agreementManage`
- **หน้าที่:** ศูนย์กลางตรวจสอบข้อตกลงทั้งหมดที่ต้องลงนามหรือลงนามแล้ว
- **องค์ประกอบ UI:**
  - แท็บ `To be signed` (รอลงนาม) และ `Signed` (ลงนามแล้ว)
  - ช่องค้นหาและปุ่ม `Reset` ตาม `Agreement name`
  - ตารางคอลัมน์ `Name`, `Version`, `Signed`, `Operation`

### 4.5 Merchant Service
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/merchant`
- **สถานะปัจจุบัน:** `Not enabled` *(ติด Agreement ทางการเงิน — ยังไม่ได้กดยอมรับ/เปิดใช้งาน)*
- **หน้าที่:** ลงทะเบียนข้อมูลธนาคารและภาษี เพื่อรับสิทธิ์การขายสินค้า/รับส่วนแบ่งรายได้จาก Huawei (จำเป็นสำหรับ `HUAWEI IAP`, `Publisher Service`, และ `HUAWEI Themes` แบบเสียเงิน)
- **องค์ประกอบ UI และฟอร์ม:**
  - **Bank information:** `Bank country/region`, `Bank name/number`, `Branch name/number`, `SWIFT code`, `Account name/number`, `Default settlement currency`
  - **Tax information:** `Tax resident information`, `Legal entity name`, `Address`, `Tax qualification`, `VAT/reason`
  - **ปุ่มดำเนินการ:** `Submit`, `Cancel`
- **คู่มืออ้างอิง:**
  - `View settlement guide`: [Checkout & Settlement Guide](https://developer.huawei.com/consumer/en/doc/start/checkoutguide-0000001053128363)
  - [HUAWEI Developers Merchant Service Agreement](https://developer.huawei.com/consumer/en/doc/start/merchantserviceagreement-0000001052848245)

### 4.6 Team Account
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/teamAccountInfoList`
- **หน้าที่:** เพิ่มบัญชี HUAWEI ID ของสมาชิกทีมเข้ามาช่วยทำงานโดยกำหนดสิทธิ์ระดับบทบาท (Role) และระดับแอป (Apps) ได้
- **องค์ประกอบ UI:** ปุ่ม `Add member account`, ช่องค้นหาตาม `HUAWEI ID` / `Member name`, ตารางคอลัมน์ `HUAWEI ID`, `Member name`, `Role`, `Apps`, `Status`, `Invited`, `Expires`, `Operation`
- **วิธีใช้งาน (User Manual):** กด `Add member account` -> ระบุ HUAWEI ID เป้าหมาย -> เลือก Role (เช่น Admin, Developer, Operations, Finance) และแอปที่อนุญาต -> ส่งคำเชิญ
- **คู่มืออ้างอิง:** [Team Account Guide](https://developer.huawei.com/consumer/en/doc/start/team-account-guides-0000001053785552) | [Operation Guide for Team Account Holders](https://developer.huawei.com/consumer/en/doc/overview/member-operation-guide-0000001064000864)

### 4.7 Account Group
- **URL:** `https://developer.huawei.com/consumer/en/console/setting/accountGroup`
- **หน้าที่:** จัดกลุ่มบัญชีนักพัฒนาหลายบัญชีที่เกี่ยวข้องกันให้อยู่ภายใต้กลุ่มเดียว
- **องค์ประกอบ UI:** ปุ่ม `New group`
- **คู่มืออ้างอิง:** [Account Group Guide](https://developer.huawei.com/consumer/en/doc/start/account-group-0000001188540424)

---

## 5. เมนูแถบซ้าย: My accounts

### 5.1 Credited
- **URL:** `https://developer.huawei.com/consumer/en/console/account/newEarnings/settlement` (และ `/dispute`)
- **สถานะปัจจุบัน:** *(ติดเงื่อนไข — ยังไม่เปิดใช้งาน: ระบบแสดง Modal แจ้งว่า "You have not enabled Merchant Service" พร้อมลิงก์ติดต่อ Support)*
- **หน้าที่:** ตรวจสอบใบแจ้งยอดเงินโอน (Settlement) และจัดการข้อพิพาท (Dispute) จากรายได้ทุกบริการ
- **องค์ประกอบ UI:**
  - **แท็บ:** `Settlements` (`/settlement`) และ `Disputes` (`/dispute`)
  - **ตัวกรองและปุ่ม:** `Sheet ID`, `Payment batch No.`, `Service type`, `Status`, `Period` (`Last 6 months` / `Last 3 months` / `Last 2 months`), `Payment report`, `Search`, `Reset`, `Batch confirm`
- **คู่มืออ้างอิง:** [Settlement FAQs](https://developer.huawei.com/consumer/en/doc/help/400104) | [Settlement Guide](https://developer.huawei.com/consumer/en/doc/start/checkoutguide-0000001053128363) | [Operation Guides Overview](https://developer.huawei.com/consumer/en/doc/overview/operation-guides-0000001064120760)

---

## 6. เมนูแถบซ้าย: API services

> **หมายเหตุ:** เมนู 6.1–6.3 ปัจจุบันชี้ไปที่ `/console/api/myProject` และแสดงข้อความ `"No project information. Create a project first."` พร้อมปุ่ม `Create project`

### 6.1 Credentials
- **URL:** `https://developer.huawei.com/consumer/en/console/api/myProject`
- **หน้าที่:** สร้างและจัดการ Credential เพื่อยืนยันตัวตนเวลาแอปหรือเซิร์ฟเวอร์เรียกใช้ HMS APIs:
  - **Service Account Key:** ดาวน์โหลดไฟล์ Key เพื่อสร้าง JWT สำหรับ Server-to-Server
  - **OAuth 2.0 Client ID:** สำหรับแอปขอสิทธิ์เข้าถึงข้อมูลผู้ใช้ (เช่น ดึงข้อมูลสุขภาพจาก Health Kit)
  - **API Key:** สำหรับระบุโปรเจกต์และตรวจสอบโควตา Public APIs

### 6.2 API Library
- **URL:** `https://developer.huawei.com/consumer/en/console/api/myProject`
- **หน้าที่:** คลังรวม API ของ Huawei ใช้สำหรับค้นหาและกด `Enable` เพื่อเปิดใช้ API ให้กับโปรเจกต์ (บาง API อาจต้องกดยอมรับข้อตกลงก่อนเปิด)

### 6.3 Scopes
- **URL:** `https://developer.huawei.com/consumer/en/console/api/myProject`
- **หน้าที่:** กำหนดรายการ OAuth Scopes (สิทธิ์การเข้าถึงข้อมูล เช่น ข้อมูลโปรไฟล์, ข้อมูลก้าวเดิน, อัตราการเต้นหัวใจ) ที่โปรเจกต์สามารถขอจากผู้ใช้ได้

### 6.4 Privacy contact info
- **URL:** `https://developer.huawei.com/consumer/en/console/api/privacy-contactor-list`
- **หน้าที่:** บันทึกข้อมูลผู้ติดต่อด้านความเป็นส่วนตัวตามกฎหมาย GDPR Article 30
- **องค์ประกอบ UI:** ปุ่ม `Add`; ตารางคอลัมน์ `Project`, `Role`, `Name`, `Email`, `Phone`, `Address`, `Updated`, `Operation`

---

## 7. รายละเอียดบริการทั้งหมดใน App services (20 บริการ)

### 7.1 Distribution and promotion (2 บริการ)

1. **AppGallery Connect**
   - **คำอธิบายบนการ์ด:** *"Your one-stop open platform covers the entire app lifecycle: innovation, development, distribution, operation, and analysis."*
   - **ปลายทาง:** เปิดแท็บใหม่ไปที่ `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/` *(เข้าใช้งานได้ทันที ไม่ติด Agreement ทางการเงิน)*
   - **หน้าที่:** ศูนย์กลางหลักสำหรับสร้างโปรเจกต์/แอป, จัดการ Certificate, วิเคราะห์ข้อมูล และตั้งค่าบริการ Cloud/Growth ทั้งหมด
   - **คู่มือ:** [AppGallery Connect Documentation Directory](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/introduction-0000001059240499)

2. **App release**
   - **คำอธิบายบนการ์ด:** *"Distribute your app to users worldwide."*
   - **ปลายทาง:** เปิดแท็บใหม่ไปที่ `https://developer.huawei.com/consumer/en/service/josp/agc/index.html?cid=97458334310914177&id=97458334310914199#/`
   - **หน้าที่:** อัปโหลดไฟล์ติดตั้ง (`.apk`, `.aab`, `.app`), กรอกรายละเอียดสโตร์, ตั้งราคา/ประเทศ และส่งตรวจเพื่อเผยแพร่บน AppGallery

---

### 7.2 Monetize Service (1 บริการ)

3. **Publisher Service**
   - **คำอธิบายบนการ์ด:** *"Monetize your app traffic with this platform."*
   - **ปลายทาง:** เปิดแท็บใหม่ไปที่ `Petal Publisher Center` (`https://developer.huawei.com/consumer/en/service/ads/publisher/html/index.html?lang=en#/navigat/homePage`) แต่ถูก Redirect ทันทีไปหน้า `#/merchantNotAuthenticated`
   - **สถานะ Agreement:** *(ติดเงื่อนไข Agreement/Activation — ยังไม่ได้กดยอมรับ: ระบบแจ้งว่า "Merchant Service not enabled" และมีปุ่ม `Merchant Service` ให้ไปเปิดบริการทางการเงินก่อนจึงจะเข้าเมนูจัดการสื่อโฆษณาได้)*
   - **ขั้นตอนใช้งาน (ตามคู่มือทางการ):** เปิด Merchant Service -> ยอมรับ Petal Ads Publisher Service Agreement -> `App management > Add app` (แอปมักต้องเผยแพร่บน AppGallery ก่อน) -> `Ad unit management > Add ad unit` (เลือก Banner, Native, Rewarded, Interstitial, Splash, Roll) -> ทดสอบด้วย Test Ad Unit ID หรือเพิ่ม Test Device -> ดูรายงานหรือดึงผ่าน Reporting API (`https://ads.cloud.huawei.com/openapi/monetization/reports/v1/publisher`)

---

### 7.3 Development (12 บริการ)

4. **HUAWEI IAP**
   - **คำอธิบายบนการ์ด:** *"Grow your revenue faster with mainstream payments."*
   - **ปลายทาง / สถานะ:** *(ติดเงื่อนไข Agreement/Activation — ยังไม่ได้เปิดใช้งาน: เมื่อคลิกจะพาไปหน้า `/console/setting/merchant` เนื่องจากต้องเปิด `Merchant Service` เพื่อรับชำระเงินในแอป)*

5. **HUAWEI ID**
   - **คำอธิบายบนการ์ด:** *"Enjoy convenient access to Huawei's user base."*
   - **URL ภายใน:** `https://developer.huawei.com/consumer/en/console/service/AppService/myServiceList/32`
   - **สถานะ Agreement:** *(ติด Agreement — กดยอมรับแล้ว: **Agreement on Use of Huawei APIs** ฉบับปรับปรุง Jan 16, 2026 เป็นข้อตกลงเสริมสำหรับใช้งาน API/SDK ฟรี, เงื่อนไขประมวลผลข้อมูล GDPR/EU SCC และ AppTouch โดยไม่มีภาระผูกพันทางการเงิน)*
   - **UI ด้านใน:** ปุ่ม `Apply for HUAWEI ID`, ตาราง `Product name`, `Product type`, `Updated`, `Operation`, และลิงก์ `View agreements`
   - **คู่มือในหน้า:** [Self-check](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/dev-self-check-0000001050195995) | [Integrate SDK](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/as-integration-hms-core-sdk-0000001050436235) | [Development Guide](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/introduction-0000001050048870) | [FAQs](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/faq-0000001050048966)

6. **HUAWEI HiAI**
   - **คำอธิบายบนการ์ด:** *"Experience open AI services, apps, and chipset capabilities."*
   - **URL ภายใน:** `https://developer.huawei.com/consumer/en/console/service/AppService/myServiceList/59`
   - **สถานะ Agreement:** *(ติด Agreement — กดยอมรับแล้ว: **HUAWEI HiAI Agreement** ข้อตกลงใช้งาน AI SDK/API/DDK มาตรฐาน ไม่เกี่ยวกับการเงิน)*
   - **UI ด้านใน:** ปุ่ม `Apply for HUAWEI HiAI`, ตาราง `Product name`, `Updated`, `Operation`, และลิงก์ `View agreements`, `Download SDK`
   - **คู่มือในหน้า:** [HUAWEI HiAI Development Guide](https://developer.huawei.com/consumer/en/doc/2020314)

7. **Health Service Kit**
   - **คำอธิบายบนการ์ด:** *"Gain access to the fitness and health data of users with the help of HUAWEI Health Service Kit."*
   - **URL ภายใน:** `https://developer.huawei.com/consumer/en/console/service/AppService/service/1044` (แสดงผลผ่าน embedded iframe)
   - **สถานะ Agreement:** *(ติด Agreement — กดยอมรับแล้วครบทั้ง 4 ฉบับ: **1.** `Agreement on Use of Huawei APIs` [การใช้ API/GDPR], **2.** `Huawei AppGallery Connect Service Agreement` [ข้อตกลงแพลตฟอร์ม AGC], **3.** `AppGallery Connect Data Processing Addendum` [ข้อตกลงประมวลผลข้อมูลส่วนบุคคล], **4.** `HUAWEI Health Service Kit Service Agreement` [กฎการใช้งาน API และความปลอดภัยข้อมูลสุขภาพ] — ทั้งหมดไม่เกี่ยวกับการเงิน)*
   - **UI ด้านใน:** ปุ่ม `Apply for Health Service Kit`, ตารางคอลัมน์ `Product Name`, `APP ID`, `Product Type`, `Status`, `Number of Test Users (Current/Maximum)`, `Last Updated`, `Operation`, และปุ่ม `View Agreement`
   - **คู่มือในหน้า:** [Android Development Guide](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/overview-dev-android-0000001050071671) | [Cloud & HTML5 Development Guide](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/overview-restful-api-0000001050071695) | [Approval Mechanism Updates](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/apply-kitservice-0000001050071707) | [FAQ](https://developer.huawei.com/consumer/en/doc/development/HMSCore-Guides/faq-0000001467892241) | [Community Forum](https://forums.developer.huawei.com/forumPortal/en/home)

8. **Wear Engine**
   - **คำอธิบายบนการ์ด:** *"Provide wearable device distributed capabilties to enterprise app developers"*
   - **URL ภายใน:** `https://developer.huawei.com/consumer/en/console/service/AppService/service/1062` (แสดงผลผ่าน embedded iframe)
   - **สถานะ Agreement:** *(ติด Agreement — กดยอมรับแล้ว: **HUAWEI Wear Engine Service Agreement** ปรับปรุง June 4, 2021 เป็นข้อตกลงเสริมการใช้งาน API/โปรโตคอลเชื่อมต่ออุปกรณ์สวมใส่ ไม่มีค่าใช้จ่าย)*
   - **UI ด้านใน:** ป้ายสถานะ `Beta`, ปุ่ม `Apply for Wear Engine`, ตาราง `Product Name`, `APP ID`, `Product Type`, `Status`, `Last Updated`, `Operation`, และ `View Agreement`
   - **คู่มือในหน้า:** [Development Guide](https://developer.huawei.com/consumer/en/doc/development/connectivity-Guides/service-introduction-0000000000018585) | [Sample Code](https://developer.huawei.com/consumer/en/doc/phone-samplecode-0000001050820291) | [FAQ](https://developer.huawei.com/consumer/en/doc/development/connectivity-Guides/faq-0000001050818031)

9. **HarmonyOS Development Agreement**
   - **คำอธิบายบนการ์ด:** *"HarmonyOS Application Development Service Agreement"*
   - **URL ภายใน:** `https://developer.huawei.com/consumer/en/console/service/AppService/harmonyOsCard`
   - **สถานะ Agreement:** *(ติด Agreement — กดยอมรับแล้ว: **HarmonyOS Application Development Services Agreement** มีผล April 16, 2021 ครอบคลุมสิทธิ์การใช้งานชุดพัฒนา HarmonyOS แบบ royalty-free, การพัฒนา/ทดสอบ, IPR และความปลอดภัยไซเบอร์ ไม่เกี่ยวกับการเงิน)*
   - **UI ด้านใน (หัวข้อ `HarmonyOS Developer Authorization`):** ลิงก์ `View agreements`, `Download IDE`, `Codelabs`, `Development Guide`, `Debug app on emulator`, `FAQs`

10. **Auth Service**
    - **คำอธิบายบนการ์ด:** *"Build a secure and reliable user authentication system."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184595940179&type=project`
    - **หน้าที่:** ระบบยืนยันตัวตนสำเร็จรูป (Mobile, Email, Anonymous, HUAWEI ID, Google ฯลฯ)
    - **คู่มือ:** [Auth Service Guide](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/agc-auth-service-introduction-0000001054338779)

11. **Cloud Functions**
    - **คำอธิบายบนการ์ด:** *"Upload your functions to run your service code."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184595931747&type=project`
    - **หน้าที่:** รันโค้ด Serverless (FaaS) ขยายสเกลอัตโนมัติ รองรับ Trigger จาก Auth Service, Cloud Storage, Cloud DB
    - **คู่มือ:** [Cloud Functions Guide](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/agc-cloudfunctions-introduction-0000001058927429)

12. **Cloud Hosting**
    - **คำอธิบายบนการ์ด:** *"Build your secure and fast serverless website."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596114810&type=project`
    - **หน้าที่:** โฮสต์เว็บ Static และ Single-Page App พร้อม SSL, multi-version control และ CDN
    - **คู่มือ:** [Cloud Hosting Guide](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/agc-cloudhosting-introduction-0000001059424911)

13. **Cloud Storage**
    - **คำอธิบายบนการ์ด:** *"Store user content by loading accessible SDKs."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596115422&type=project`
    - **หน้าที่:** เก็บไฟล์ผู้ใช้ (ภาพ, เสียง, วิดีโอ) โดยเรียกผ่าน SDK จากฝั่งไคลเอนต์ได้อย่างปลอดภัย
    - **คู่มือ:** [Cloud Storage Guide](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/agc-cloudstorage-introduction-0000001058728407)

14. **Cloud DB**
    - **คำอธิบายบนการ์ด:** *"Build an app capable of cloud-device, device-device data synergy."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184595983980&type=project`
    - **หน้าที่:** ฐานข้อมูลที่ซิงค์ข้อมูลระหว่างอุปกรณ์กับคลาวด์แบบ Real-time และใช้งานแบบ Offline ได้
    - **คู่มือ:** [Cloud DB Guide](https://developer.huawei.com/consumer/en/doc/appgallery-connect-guides/agc-clouddb-introduction-0000001054388339)

15. **Quality services**
    - **คำอธิบายบนการ์ด:** *"Detect app errors in real time for quick error resolution."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596033624&type=project`
    - **หน้าที่:** ตรวจจับ Crash และวิเคราะห์คุณภาพ/ประสิทธิภาพแอปแบบ Real-time

---

### 7.4 Grow & Operation Services (5 บริการ)

16. **Operations services**
    - **คำอธิบายบนการ์ด:** *"Refine your operations to grow your user base and revenue."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=97458334310914211&type=app`
    - **หน้าที่:** เครื่องมือบริหารจัดการผู้ใช้และแคมเปญการตลาดระดับแอป

17. **A/B Testing**
    - **คำอธิบายบนการ์ด:** *"Run group experiments to find your app's best variant."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596031957&type=project`
    - **หน้าที่:** ทำการทดลองเปรียบเทียบกลุ่มผู้ใช้ ทำงานร่วมกับ Remote Configuration และ App Messaging
    - **คู่มือ:** [A/B Testing Introduction](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-abtest-introduction-0000001058742512)

18. **Remote Configuration**
    - **คำอธิบายบนการ์ด:** *"Tweak how your app looks and works without version updates."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184595958872&type=project`
    - **หน้าที่:** ปรับเปลี่ยนพารามิเตอร์และพฤติกรรมแอปจากระยะไกลตามเงื่อนไข (เวอร์ชัน, ประเทศ, ภาษา, % Rollout) พร้อม Rollback ได้
    - **คู่มือ:** [Introduction](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-remoteconfig-introduction-0000001058485901) | [Parameters & Conditions](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-remoteconfig-parameters-0000001058925528)

19. **App Messaging**
    - **คำอธิบายบนการ์ด:** *"Send contextual messages to encourage use of key app functions."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596112422&type=project`
    - **หน้าที่:** ส่ง Pop-up, Banner หรือรูปภาพแนะนำฟีเจอร์ภายในแอปให้ผู้ใช้ที่กำลังใช้งานอยู่
    - **คู่มือ:** [Introduction](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-appmessaging-introduction-0000001059170281) | [Creating Messages](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-appmessaging-define-0000001058930268)

20. **App Linking**
    - **คำอธิบายบนการ์ด:** *"Deep link users to in-app content across many platforms."*
    - **ปลายทาง:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/redirectToService?menuId=9249519184596031954&type=project`
    - **หน้าที่:** สร้าง Deep Link ข้ามแพลตฟอร์ม (Android, iOS, HarmonyOS) รองรับ Deferred Deep Linking แม้ผู้ใช้ยังไม่ได้ติดตั้งแอป
    - **คู่มือ:** [Introduction](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-applinking-introduction-0000001058864761) | [Creating Cross-Platform Links](https://developer.huawei.com/consumer/en/doc/appgalleryconnect-guides/agc-applinking-create-links-agc-0000001058864765)

---

## 8. รายละเอียด Content services (HUAWEI Themes)

- **URL ปลายทาง:** `https://developer.huawei.com/consumer/en/service/theme/ra/devunion/openPlatform/refactor/#/home` (ชื่อหน้า: `Huawei Theme Alliance`)
- **สถานะ Agreement / Tips:** *(ยังไม่ได้กดยอมรับ Merchant Agreement — เมื่อเปิดเข้าหน้าเว็บจะแสดงหน้าต่างแจ้งเตือน 2 ข้อ:)*
  1. **Tips 1:** หากต้องการอัปโหลดผลงานแบบเสียเงิน ต้องลงนาม **Merchant Agreement** ที่ `Developer Center > Settings > Merchant Service` ก่อน (หากยังไม่ลงนาม จะส่งได้เฉพาะผลงานฟรี)
  2. **Tips 2:** ข้อมูลส่วนตัวยังไม่สมบูรณ์ ยังไม่สามารถเผยแพร่ผลงานได้ ต้องไปกรอกข้อมูลส่วนตัวให้ครบก่อน
- **องค์ประกอบ UI ด้านใน:**
  - **Top bar:** `HUAWEI Themes`, dropdown `All services`, เมนูผู้ใช้
  - **การ์ดหลัก:** `My Work` (จัดการผลงาน), `Income Report` (รายงานรายได้)
  - **ตาราง `Latest Works` (`More`):** `Title`, `Type Of Work`, `Share Type`, `Cooperation Status`, `Version`, `Revenue sharing ratio`, `Status`, `Region`, `Update Time`
  - **แผงขวา:** `Putaways: 0`, ปุ่ม `Entering the Personal Center`
  - **Bulletin (`More`):** ประกาศนโยบายและรอบจ่ายเงินสำหรับนักพัฒนาบุคคลธรรมดา
  - **Help:** `Entry Guide`, `Guidance Document`, `Designer's Tool` (เครื่องมือออกแบบ Theme Studio สำหรับทำธีมมือถือและ Watch Face)

---

## 9. โครงสร้างภายใน AppGallery Connect (AGC)

**URL:** `https://developer.huawei.com/consumer/en/service/josp/agc/index.html#/` *(เข้าใช้งานได้โดยตรง ไม่ติด Agreement ทางการเงิน)*

- **หน้าแรก (`#/`):**
  - ตัวนับสถานะ: `0 Released apps`, `0 Apps under review`
  - `Interaction center to-do list`
  - การ์ด `Getting started`: `One-stop platform for atomic services`, `Cloud Testing`, `App release`, `Data overview`, `Cloud Debugging`, `Push Kit`, `App promotion`, `App Linking`
- **เมนูนำทางหลัก 5 ส่วน:**
  1. **Apps and atomic services (`#/myApp`):** รายการแอป HarmonyOS/Android, ตัวกรอง `Devices supported` / `Status` / `Release`, ปุ่ม `Create now`, `View document`, `Watch video`
  2. **Analytics (`#/analysis`):** HUAWEI Analytics สำหรับดูพฤติกรรมผู้ใช้, Event, Retention
  3. **Users and permissions (`#/ups/...`):** จัดการสิทธิ์ผู้ใช้งานระดับ AGC
  4. **Certificates, app IDs, and profiles (`#/harmonyOSDevPlatform/...`):** ขอและดาวน์โหลด Debug/Release Certificate (`.cer`) จากไฟล์ `.csr` (Debug ปกติอายุ 1 ปีสำหรับ Verified account, Release อายุ 3 ปี) และจัดการ App IDs / Profiles
  5. **Development and services (`#/myProject`):** สร้างโปรเจกต์ (`My projects`), ตั้งค่า `Project settings > General information` (เช่น ใส่ `SHA-256 certificate fingerprint`), และตั้งค่าบริการ Cloud/Growth ทั้งหมด

---

## 10. แนวทางประยุกต์ใช้สำหรับ HUAWEI Watch Fit 4 Pro + vivo X300

เนื่องจากคุณใช้ **HUAWEI Watch Fit 4 Pro** คู่กับมือถือ Android **vivo X300** (ซึ่งเชื่อมนาฬิกาผ่านแอป Huawei Health และมีบัญชี HUAWEI ID อยู่แล้ว) บริการที่นำไปต่อยอดได้จริงทันทีมีดังนี้:

1. **Health Service Kit (พร้อมใช้งาน — กด Agreement แล้ว):**
   - เขียนแอป Android บน vivo X300 หรือใช้ **Cloud REST API** ดึงข้อมูลก้าวเดิน, อัตราการเต้นหัวใจ (HR), SpO2, การนอน และประวัติออกกำลังกายจาก Fit 4 Pro มาวิเคราะห์หรือทำ Dashboard ส่วนตัว
2. **Wear Engine (พร้อมใช้งาน — กด Agreement แล้ว):**
   - พัฒนาแอป Android บน vivo X300 ให้สื่อสารกับ Fit 4 Pro โดยตรง เช่น ส่งข้อความ/แจ้งเตือนแบบกำหนดเองไปแสดงบนนาฬิกา หรือรับเหตุการณ์การสวมใส่/คำสั่งควบคุมจากนาฬิกา
3. **HUAWEI ID + Auth Service:**
   - ใช้ HUAWEI ID เป็นระบบ Login ในแอปบน vivo X300 เพื่อขอ OAuth Token ไปดึงข้อมูลจาก Health Service Kit ได้อย่างราบรื่น
4. **AppGallery Connect (Cloud DB + Cloud Functions + Cloud Hosting):**
   - ทำระบบ Backend เก็บข้อมูลสุขภาพระยะยาวและสร้างเว็บ Dashboard แบบ Serverless ฟรี โดยไม่ต้องเช่า VPS เอง
5. **HUAWEI Themes (`Theme Alliance`):**
   - ใช้ Theme Studio ออกแบบหน้าปัดนาฬิกา (Watch Face) สำหรับ Fit 4 Pro ไว้ใช้เองหรือเผยแพร่ฟรี (หรือเปิด Merchant Service หากต้องการขาย)
