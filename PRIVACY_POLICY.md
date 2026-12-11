# Privacy Policy for HuaKoi

**Effective Date:** December 11, 2026  
**Last Updated:** December 11, 2026  
**Application Name:** HuaKoi  
**Developer Contact:** [tlrc2004@gmail.com](mailto:tlrc2004@gmail.com)

---

## 1. Overview

HuaKoi ("the Application") is a desktop web dashboard designed to help authenticated users view and analyze their own fitness, activity, heart rate, sleep, and workout telemetry retrieved from **Huawei Health Service Kit (Cloud REST API v2)**.

We respect your privacy and are committed to protecting your personal and health data in accordance with applicable data protection laws and Huawei Health Service Kit compliance requirements.

---

## 2. Health and Fitness Data We Access

With your explicit OAuth 2.0 authorization via **HUAWEI ID**, the Application accesses only the specific read-only permissions you grant from **Huawei Health Service Kit**:

### 2.1 Activity Data
| Permission | Huawei Health Kit Scope / Data Type | Purpose in HuaKoi |
| --- | --- | --- |
| **Steps** | `https://www.huawei.com/healthkit/step.read` | Display daily step counts and historical step trends on the Overview dashboard |
| **Distance, Ascent & Altitude** | `https://www.huawei.com/healthkit/distance.read` | Display daily total distance (km) and workout distance, elevation gain, and altitude metrics |
| **Calories** | `https://www.huawei.com/healthkit/calories.read` | Display daily active calorie expenditure (kcal) and per-workout calories burnt |
| **Medium- and High-Intensity** | Activity intensity read permission | Display daily moderate-to-vigorous intensity minutes on the Overview dashboard |
| **Active Hours** | Active hours read permission | Display daily active hours progress to help monitor regular movement |
| **Daily Activity Summary** | Consolidated daily activity summary | Render daily KPI summary cards efficiently on the Overview dashboard |
| **Exercise Goals** | Personal exercise goals read permission | Compare daily activity progress against your personal fitness targets |
| **Sport Achievement** | Personal sport achievements read permission | Display personal fitness milestones and best records on the dashboard |

### 2.2 Activity Records & Location
| Permission | Huawei Health Kit Scope / Data Type | Purpose in HuaKoi |
| --- | --- | --- |
| **Activity Record** | `https://www.huawei.com/healthkit/activity.read` | Display historical workout sessions, durations, calories, distance, and pace splits |
| **Activity** | Granular exercise activity sample sets | Plot detailed time-series charts (cadence and speed) on the Workout Detail page |
| **Location** | `https://www.huawei.com/healthkit/location.read` | Render outdoor workout GPS routes on an interactive map |
| **Sport Ability** | Sport ability read permission | Display personal running and training performance indicators |

### 2.3 Health Data
| Permission | Huawei Health Kit Scope / Data Type | Purpose in HuaKoi |
| --- | --- | --- |
| **Heart Rate** | `https://www.huawei.com/healthkit/heartrate.read` | Display 24-hour heart rate timelines, min/max/average/latest BPM, and workout heart rate charts |
| **Sleep** | `https://www.huawei.com/healthkit/sleep.read` | Display overnight sleep duration, bedtime/wake time, and sleep stage breakdowns (Deep, Light, REM, Awake) |

### 2.4 Historical Data
| Permission | Scope / Window | Purpose in HuaKoi |
| --- | --- | --- |
| **Reading Historical Data** | Up to **One Year** | Fetch past fitness, workout, heart rate, and sleep records read-only on demand when browsing past dates or reviewing long-term training trends, without storing records in any persistent server database |

The Application does **not** request write permissions and does **not** modify or delete any data stored in your Huawei Health account.

---

## 3. How We Use Your Data (Server-to-Server Architecture)

HuaKoi operates using a **stateless Server-to-Server backend proxy**:

1. You sign in directly through Huawei's official OAuth 2.0 authorization page (`oauth-login.cloud.huawei.com`).
2. The HuaKoi backend exchanges the OAuth authorization code for an access token and refresh token using Huawei's token endpoint.
3. When you view a dashboard page, the backend forwards your read-only request to the Huawei Health Kit Cloud REST API v2 (`health-api.cloud.huawei.com`) and transforms the response into charts and summaries displayed in your browser.
4. Your data is used **strictly** to display your own fitness and health analytics back to you.

---

## 4. Data Storage, Retention, and Security

- **No Persistent Health Database:** HuaKoi is completely stateless regarding health and fitness records. Your steps, calories, distance, heart rate, sleep segments, workouts, and GPS coordinates are **not** stored in any persistent server database, log file, or external storage. Data is processed transiently in memory only for the duration of the API request and sent directly to your browser session.
- **Session Cookies:** Your Huawei OAuth 2.0 `access_token` and `refresh_token` are stored only in `HttpOnly`, `SameSite=Lax` browser cookies so the backend can authenticate requests to Huawei Health Kit on your behalf. No passwords or HUAWEI ID credentials are ever collected or stored by HuaKoi.
- **Transport Security:** All communications between the HuaKoi backend and Huawei OAuth / Huawei Health Kit APIs are encrypted in transit via **HTTPS/TLS**.
- **Third-Party Map Tiles:** When viewing a workout with a GPS route, your browser loads base map tiles from OpenStreetMap (`tile.openstreetmap.org`) solely for map rendering; your health metrics and identity are never sent to OpenStreetMap.

---

## 5. Data Sharing and Disclosure

We do **not**:

- Sell, rent, trade, or monetize your personal or health data.
- Share your health or fitness data with any third-party advertisers, data brokers, or analytics providers.
- Use your Huawei Health Service Kit data for advertising, profiling, credit/insurance underwriting, or AI model training.

---

## 6. Your Rights and Revoking Consent

You have full control over your data and authorization at all times:

- **Sign Out (Clear Session):** Clicking **Sign out** in the HuaKoi interface immediately clears your `huawei_access_token` and `huawei_refresh_token` cookies from the browser. Because HuaKoi stores no health records on a server database, signing out leaves zero retained health data in the Application.
- **Revoke Huawei Health Kit Access:** You can revoke HuaKoi's access to your Huawei Health data at any time through your **HUAWEI ID Account Center** (Privacy / Account & Security → Third-party authorizations) or inside the **Huawei Health** app settings.
- **Data Access, Correction, Export, or Deletion Requests:** Since HuaKoi does not persistently store your health data, your underlying health records remain solely under your control in Huawei Health. If you have any questions or wish to request verification/deletion of any session or support correspondence, please contact us at [tlrc2004@gmail.com](mailto:tlrc2004@gmail.com).

---

## 7. Children's Privacy

HuaKoi is not intended for individuals under the age required to consent to personal data processing in their jurisdiction (or under 16 years of age where applicable). We do not knowingly collect health data from children.

---

## 8. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect technical changes or compliance updates. Any updates will be posted to this document with a revised "Last Updated" date.

---

## 9. Contact Information

If you have any questions, concerns, or privacy requests regarding HuaKoi, please contact:

- **Developer:** HuaKoi Developer
- **Email:** [tlrc2004@gmail.com](mailto:tlrc2004@gmail.com)
- **Repository:** [https://github.com/TorlapSayHi/HuaKoi](https://github.com/TorlapSayHi/HuaKoi)
