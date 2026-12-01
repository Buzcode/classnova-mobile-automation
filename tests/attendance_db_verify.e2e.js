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

    // Step 2: Target Chemistry's "Start Attendance" button safely
    console.log('[Step 2] Locating Chemistry Start Attendance button...');
    
    // First wait for at least one "Start Attendance" button to be visible
    const firstStartBtn = await $('//android.widget.TextView[@text="Start Attendance"]');
    await firstStartBtn.waitForDisplayed({ timeout: 10000 });

    const startBtns = await $$('//android.widget.TextView[@text="Start Attendance"]');
    console.log(`Found ${startBtns.length} "Start Attendance" button(s).`);

    if (startBtns.length > 1) {
      console.log('Clicking Chemistry Start Attendance (second button)...');
      await startBtns[1].click();
    } else {
      console.log('Clicking available Start Attendance button...');
      await startBtns[0].click();
    }

    // Step 3: Locate Arav Khan in the roll-call list
    console.log('[Step 3] Verifying Arav Khan on roll-call list...');
    const aravRow = await $('//*[contains(@text, "Arav Khan")]');
    await aravRow.waitForDisplayed({ timeout: 10000 });
    console.log('Found student: Arav Khan #01 (Marked Present by default)');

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
    const dbRecord = await oracleHelper.getStudentAttendance('STU_ARAV_01', '2026-12-01');
    console.log('[DB Result] Fetched record from Oracle:', dbRecord);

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