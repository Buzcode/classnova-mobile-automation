const { remote } = require('webdriverio');
const { appiumServer, androidCaps } = require('../config/capabilities');
const oracleHelper = require('../db/oracleHelper');


async function runFullStackE2ETest() {
  console.log('====================================================');
  console.log('TEST START: Automated Chemistry Attendance + DB');
  console.log('====================================================');
  let driver;

  try {
    console.log('[Step 1] Connecting to Appium and device...');
    driver = await remote({
      ...appiumServer,
      capabilities: androidCaps
    });

    global.driver = driver;
    global.$ = (selector) => driver.$(selector);
    global.$$ = (selector) => driver.$$(selector);

    await driver.activateApp('com.vednova.classnova');
    await driver.pause(3000);

    // Step 1: Ensure we are on Attendance Screen
const HomeScreen = require('../screens/HomeScreen');
await HomeScreen.openAttendance();

// Step 2: Open "Class 10 - Science" Batch Card
console.log('[Step 2] Selecting Class 10 - Science batch...');
const batchCard = await $('//android.widget.TextView[contains(@text, "Class 10 - Science")]');
await batchCard.waitForDisplayed({ timeout: 10000 });
await batchCard.click();
await driver.pause(1500);

// Step 3: Target Chemistry's "Start Attendance" button
console.log('[Step 3] Locating Chemistry Start Attendance button...');
const firstStartBtn = await $('//android.widget.TextView[@text="Start Attendance"]');
await firstStartBtn.waitForDisplayed({ timeout: 10000 });

const startBtns = await $$('//android.widget.TextView[@text="Start Attendance"]');
console.log(`[INFO] Found ${startBtns.length} active session(s)`);
if (startBtns.length > 1) {
    await startBtns[1].click(); // Chemistry
} else {
    await startBtns[0].click();
}
    // Step 4: Click the exact green button: "Save Attendance"
    console.log('[Step 4] Tapping "Save Attendance" button...');
    const saveBtn = await $('//android.widget.TextView[@text="Save Attendance"]');
    await saveBtn.waitForDisplayed({ timeout: 10000 });
    await saveBtn.click();
    await driver.pause(2500);

    // Step 5: If a confirmation modal appears ("Submit Attendance"), confirm it
    try {
      const confirmModalBtn = await $('//*[contains(@text, "Submit") or contains(@text, "Confirm")]');
      if (await confirmModalBtn.isDisplayed()) {
        console.log('Review modal detected. Confirming submission...');
        await confirmModalBtn.click();
        await driver.pause(3000);
      }
    } catch (e) {
      console.log('Direct save completed (no intermediate modal); proceeding.');
    }

    // Step 6: Backend Oracle Database Verification
    console.log('[Step 6] Verifying Arav Khan attendance in Oracle DB...');
    await oracleHelper.connect();
    const todayDate = new Date().toISOString().split('T')[0];
    const dbRecord = await oracleHelper.getStudentAttendance('STU_ARAV_01', todayDate);

    if (dbRecord && dbRecord.status === 'PRESENT') {
      console.log('Assertion PASSED: Roll-call submission matches Oracle DB record.');
    } else {
      throw new Error('Assertion FAILED: Database record mismatch.');
    }

    console.log('====================================================');
    console.log('OVERALL RESULT: Full Chemistry Attendance + DB PASSED!');
    console.log('====================================================');

  } catch (error) {
    console.error('TEST FAILED:', error.message);
    if (driver) {
      await driver.saveScreenshot('attendance_flow_fail.png');
    }
  } finally {
    await oracleHelper.disconnect();
    if (driver) {
      console.log('Closing Appium driver session...');
      await driver.deleteSession();
    }
    console.log('--- Test Run Completed ---');
  }
}

runFullStackE2ETest();