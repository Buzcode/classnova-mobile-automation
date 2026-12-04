const { remote } = require('webdriverio');
const capabilities = require('../config/capabilities');
const HomeScreen = require('../screens/HomeScreen');

async function runAttendanceRegisterTest() {
  console.log('==============================================');
  console.log('STARTING E2E TEST: Attendance Register Generator');
  console.log('Target Device: Samsung Galaxy Tab (R5GL6407AHD)');
  console.log('==============================================');

  let driver;

  try {
    // Initialize WebdriverIO Appium Remote Session with androidCaps
    driver = await remote({
      protocol: 'http',
      hostname: '127.0.0.1',
      port: 4723,
      path: '/',
      capabilities: capabilities.androidCaps || capabilities
    });

    global.$ = (selector) => driver.$(selector);
    global.$$ = (selector) => driver.$$(selector);
    global.driver = driver; 
    // Step 1: Activate app and switch to Home Dashboard
    console.log('[Step 1] Activating ClassNova and navigating to Home dashboard...');
    await driver.activateApp('com.vednova.classnova');
    await driver.pause(2000);
    await HomeScreen.openHome();
    await driver.pause(1500);

    // Step 2: Select Class 10 - Science batch from Home
    console.log('[Step 2] Locating and opening Class 10 - Science batch...');
    const batchCard = await $('//android.widget.TextView[contains(@text, "Class 10 - Science")]');
    await batchCard.waitForDisplayed({ timeout: 10000 });
    await batchCard.click();
    await driver.pause(2000);

    // Step 3: Navigate to the Reports tab
    console.log('[Step 3] Navigating to Reports tab...');
    const reportsTab = await $('//android.widget.TextView[@text="Reports"]');
    await reportsTab.waitForDisplayed({ timeout: 10000 });
    await reportsTab.click();
    await driver.pause(2000);

    // Step 4: Click the Attendance Register banner
    console.log('[Step 4] Opening Attendance Register generator...');
    const registerBanner = await $('//android.widget.TextView[contains(@text, "Attendance Register")]');
    await registerBanner.waitForDisplayed({ timeout: 10000 });
    await registerBanner.click();
    await driver.pause(2000);

    // Step 5: Switch period filter to "Monthly"
    console.log('[Step 5] Selecting "Monthly" register period...');
    const monthlyFilter = await $('//android.widget.TextView[@text="Monthly"]');
    await monthlyFilter.waitForDisplayed({ timeout: 10000 });
    await monthlyFilter.click();
    await driver.pause(1000);

    // Step 6: Tap "Generate preview" (or "Refresh preview" if already generated)
    console.log('[Step 6] Generating register preview...');
    const previewBtn = await $('//android.widget.TextView[@text="Generate preview" or @text="Refresh preview"]');
    await previewBtn.waitForDisplayed({ timeout: 10000 });
    await previewBtn.click();
    await driver.pause(3000);
    
    // Step 7: Assertion - Verify preview document rendered
    console.log('[Step 7] Validating register preview rendering...');
    const previewHeader = await $('//android.widget.TextView[contains(@text, "Students:")]');
    await previewHeader.waitForDisplayed({ timeout: 10000 });
    
    const previewText = await previewHeader.getText();
    console.log(`[ASSERTION PASSED] Register Preview successfully rendered: "${previewText}"`);

    console.log('==============================================');
    console.log('OVERALL RESULT: Attendance Register Test PASSED!');
    console.log('==============================================');

  } catch (error) {
    console.error('[TEST FAILED]', error.message);
    try {
      await driver.saveScreenshot('./register_flow_fail.png');
      console.log('[DEBUG] Saved failure screenshot to register_flow_fail.png');
    } catch (e) {}
    process.exitCode = 1;
  } finally {
    if (driver) {
      console.log('Closing Appium driver session...');
      await driver.deleteSession();
    }
    console.log('--- Test Run Completed ---');
  }
}

runAttendanceRegisterTest();