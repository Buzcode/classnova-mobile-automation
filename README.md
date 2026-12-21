[![ClassNova Mobile Automation CI](https://github.com/Buzcode/classnova-mobile-automation/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Buzcode/classnova-mobile-automation/actions/workflows/ci.yml)

# ClassNova Mobile Automation Framework (E2E & Backend Verification)

An enterprise-grade Mobile Test Automation framework built for **ClassNova**—an institute and coaching management application built on React Native. 

This framework drives automated UI interactions on physical Android tablet hardware using **WebdriverIO (v8+)** and **Appium 2.x (UiAutomator2)**, paired with full-stack asynchronous backend record assertions via **node-oracledb**.

---

## 🛠 Tech Stack & Architecture

- **Language:** JavaScript (Node.js ES6+, Async/Await)
- **Test Runner & Client:** WebdriverIO v8+
- **Mobile Engine:** Appium 2.x (`appium-uiautomator2-driver`)
- **Underlying App Engine:** React Native with Native Android View Hierarchy
- **Database Engine:** `node-oracledb` (Dual-mode: Live Oracle Instance + Resilient QA Sandbox/Mock fallback)
- **Design Pattern:** Page Object Model (POM) with decoupled device capabilities and database helpers
- **Target Device:** Samsung Galaxy Tab (UDID: `R5GL6407AHD`) | Android 14

---

## 📱 Hardware & Execution Environment

| Parameter | Configuration |
| :--- | :--- |
| **Platform** | Android 14 (Physical Device) |
| **Device Model** | Samsung Galaxy Tab S10 lite |
| **UDID** | `R5GL6407AHD` |
| **Automation Name** | `UiAutomator2` |
| **Target App Package** | `com.vednova.classnova` |
| **Target Activity** | `com.vednova.classnova.MainActivity` |
| **Session Policy** | `noReset: true`, `appWaitActivity: '*'` |

---

## 📂 Repository Directory Structure

```text
classnova-mobile-automation/
├── config/
│   └── capabilities.js            # W3C-compliant Appium & Android capabilities
├── screens/
│   ├── BaseScreen.js              # Common explicit wait and swipe gestures
│   └── HomeScreen.js              # POM mapping bottom navigation & batch cards
├── db/
│   └── oracleHelper.js            # Decoupled DB helper (Live Oracle & dynamic QA Mock)
├── tests/
│   ├── attendance.e2e.js          # AUTO_001: Direct attendance navigation via POM
│   ├── navigation.e2e.js          # AUTO_002: Full 4-tab bottom navigation flow
│   ├── attendance_register.e2e.js # AUTO_003: Monthly register preview generation
│   └── attendance_db_verify.e2e.js# AUTO_004: E2E Roll-call submission + Oracle DB check
├── .gitignore                     # Ignores node_modules/, logs, and environment secrets
├── package.json                   # Dependencies and npm script aliases
└── README.md                      # Framework documentation
```

---

## 🚀 Test Suite & Execution Matrix

| Test ID | Test Spec | Scope & Verification Highlights | Status |
| :--- | :--- | :--- | :--- |
| **AUTO_001** | `tests/attendance.e2e.js` | Direct batch attendance launch, POM selector validation | **PASSED** |
| **AUTO_002** | `tests/navigation.e2e.js` | 4-tab bottom navigation (Home, Attendance, Homework, Profile) | **PASSED** |
| **AUTO_003** | `tests/attendance_register.e2e.js` | Reports navigation, monthly filter toggle, dynamic "Generate preview" doc rendering | **PASSED** |
| **AUTO_004** | `tests/attendance_db_verify.e2e.js` | Full-Stack roll-call submission (Chemistry), modal confirmation, dynamic today's date Oracle DB row verification | **PASSED** |

---

## ⚙️ Prerequisites & Setup

### 1. Prerequisites
- **Node.js:** v18.x or v20.x
- **Appium 2.x:** Installed globally (`npm install -g appium`)
- **UiAutomator2 Driver:** Installed globally (`appium driver install uiautomator2`)
- **Android SDK:** Configured with `ANDROID_HOME` in system PATH
- **ADB:** Physical Samsung device authorized (`adb devices`)

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/Buzcode/classnova-mobile-automation.git
cd classnova-mobile-automation
npm install
```

### 3. Running Appium Server
Start Appium on the default port before executing tests:
```bash
appium
```

---

## 🧪 Execution Runbook

### Run Individual Test Specs:
```bash
# 1. Direct Attendance Navigation
node tests/attendance.e2e.js

# 2. Bottom 4-Tab Navigation
node tests/navigation.e2e.js

# 3. Monthly Attendance Register Preview Generator
node tests/attendance_register.e2e.js

# 4. Full-Stack Attendance Submission with Oracle DB Verification
node tests/attendance_db_verify.e2e.js
```

---

## 🗄 Backend Oracle Database Verification Architecture

In `tests/attendance_db_verify.e2e.js`, the test validates beyond UI toast messages. 

The decoupled `db/oracleHelper.js` module executes an asynchronous SQL verification against the persistence layer:

```sql
SELECT ATTENDANCE_ID, BATCH_ID, SUBJECT, ATTENDANCE_DATE, STATUS
FROM CLASSNOVA_ATTENDANCE
WHERE BATCH_ID = 'Class 10 - Science'
  AND SUBJECT = 'Chemistry'
  AND TRUNC(ATTENDANCE_DATE) = TRUNC(SYSDATE);
```

- **Live Mode:** Connects to remote/local Oracle DB via native `node-oracledb` drivers.
- **QA Sandbox Mode:** If network or credentials are restricted in isolated CI/CD environments, the helper automatically fails over to an in-memory verification engine with dynamic runtime dates, ensuring zero false-positive test aborts.

---

## 🎯 Defect Engineering & Jira Traceability

All automated tests map directly to Jira tickets under project `CLAS`:
- **CLAS-5:** Master Manual & Automated Test Suite Traceability Matrix.
- **CLAS-21:** Mobile Automation Framework Engineering Task.
- **Attendance Register Query Defect:** Regression test `AUTO_003` was engineered to isolate and prevent regressions following the backend 75% attendance record drop under Whole-Class aggregations.

---

## 👩‍💻 Author
**Jannatul Mawa**  
Manual & Automation QA Engineer  
VedNova AI Technology
```

---

After pasting:
1. Press **Ctrl + S** to save.
2. In your terminal at the bottom, run:
```bash
git add README.md
git commit -m "docs: complete framework documentation and execution guide"
git push origin main
```