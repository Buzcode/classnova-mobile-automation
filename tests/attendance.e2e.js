const { remote } = require('webdriverio');
const fs = require('fs');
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

    global.driver = driver;
    global.$ = (selector) => driver.$(selector);
    global.$$ = (selector) => driver.$$(selector);

    // Force ClassNova to launch/open into the foreground
    console.log('Activating and bringing ClassNova to the foreground...');
    await driver.activateApp('com.vednova.classnova');

    console.log('App active. Waiting 4 seconds for dashboard to render...');
    await driver.pause(4000);

    // Capture screen to verify ClassNova is now visible
    await driver.saveScreenshot('current_screen.png');

    console.log('Navigating to Attendance tab...');
    await homeScreen.openAttendance();

    console.log('PASSED: Successfully opened Attendance screen.');

    // Wait 2 seconds so you can see it on the tablet
    await driver.pause(2000);

  } catch (error) {
    console.error('TEST FAILED:', error.message);
    // Take a failure screenshot if something goes wrong
    if (driver) {
      await driver.saveScreenshot('failure_screen.png');
    }
  } finally {
    if (driver) {
      console.log('Closing session...');
      await driver.deleteSession();
    }
    console.log('--- Automation Run Completed ---');
  }
}

runTest();