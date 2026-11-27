# ClassNova Mobile Automation Framework

End-to-End Mobile Test Automation Framework for ClassNova (React Native / Android) developed by Jannatul Mawa.

## Architecture & Tech Stack
- Language / Runtime: JavaScript (Node.js v22+)
- Automation Engine: Appium 2.x + UiAutomator2
- Client Library: WebdriverIO (v9+)
- Design Pattern: Page Object Model (POM)
- Database Integration: Node oracledb (Oracle DB verification)
- Target App: com.vednova.classnova

## Project Structure
classnova-mobile-automation/
├── config/             # Device capabilities and Appium server configuration
├── db/                 # Oracle database helpers and test data validation
├── data/               # Test fixtures and academy test suites
├── screens/            # Screen objects (Page Object Model)
├── tests/              # End-to-end and regression test specs
├── .gitignore          # Excluded environment and dependency files
└── package.json        # Dependencies and execution scripts

## Prerequisites
1. Node.js (v18+)
2. Android SDK with adb configured
3. Appium 2.x with uiautomator2 driver installed:
   appium driver install uiautomator2
4. Physical Android device or Emulator connected via ADB

## Setup & Installation
git clone <your-github-repo-url>
cd classnova-mobile-automation
npm install

## Running Tests
1. Start Appium server:
   appium

2. In a separate terminal, execute the attendance suite:
   npm run test:attendance

## Author
Jannatul Mawa (Manual & Automation QA Engineer)