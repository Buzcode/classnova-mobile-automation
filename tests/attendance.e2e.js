const { remote } = require('webdriverio');
const { appiumServer, androidCaps } = require('../config/capabilities');
const homeScreen = require('../screens/HomeScreen');

async function runTest() {
  console.log('--- Starting ClassNova Automation Run ---');
  let driver;

  try {
    console.log('Connecting to Appium server on http://127.0.0.1:4723 ...');
    driver = await remote({
      ...appiumServer,
      capabilities: androidCaps
    });

    console.log('App launched successfully.');

    // Give React Native views time to mount
    await driver.pause(3000);

    console.log('Navigating to Attendance tab...');
    await homeScreen.openAttendance();

    console.log('PASSED: Successfully opened Attendance screen.');

  } catch (error) {
    console.error('TEST FAILED:', error.message);
  } finally {
    if (driver) {
      console.log('Closing session...');
      await driver.deleteSession();
    }
    console.log('--- Automation Run Completed ---');
  }
}

runTest();