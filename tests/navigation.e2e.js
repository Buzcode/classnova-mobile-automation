const { remote } = require('webdriverio');
const { appiumServer, androidCaps } = require('../config/capabilities');
const homeScreen = require('../screens/HomeScreen');

async function runNavigationTest() {
  console.log('TEST START: AUTO_002 - Bottom Navigation Flow');

  let driver;

  try {
    console.log('Connecting to Appium server on http://127.0.0.1:4723 ...');
    driver = await remote({
      ...appiumServer,
      capabilities: androidCaps
    });

    global.driver = driver;
    global.$ = (selector) => driver.$(selector);
    global.$$ = (selector) => driver.$$(selector);

    console.log('Bringing ClassNova to foreground...');
    await driver.activateApp('com.vednova.classnova');
    await driver.pause(4000);

    // Step 1: Navigate to Attendance
    await homeScreen.openAttendance();
    console.log('Step 1 PASSED: Attendance tab accessible.');

    // Step 2: Navigate to Homework
    await homeScreen.openHomework();
    console.log('Step 2 PASSED: Homework tab accessible.');

    // Step 3: Navigate to Profile
    await homeScreen.openProfile();
    console.log('Step 3 PASSED: Profile tab accessible.');

    // Step 4: Return to Home
    await homeScreen.openHome();
    console.log('Step 4 PASSED: Returned to Home dashboard.');

    console.log('=============================================');
    console.log('OVERALL RESULT: AUTO_002 PASSED (All tabs verified)');
    console.log('=============================================');

  } catch (error) {
    console.error('TEST FAILED:', error.message);
    if (driver) {
      await driver.saveScreenshot('navigation_failure.png');
    }
  } finally {
    if (driver) {
      console.log('Cleaning up session...');
      await driver.deleteSession();
    }
    console.log('--- Test Run Completed ---');
  }
}

runNavigationTest();