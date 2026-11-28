module.exports = {
  appiumServer: {
    hostname: '127.0.0.1',
    port: 4723,
    path: '/'
  },
  androidCaps: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Samsung Galaxy Tab',
    'appium:udid': 'R5GL6407AHD',
    'appium:appPackage': 'com.vednova.classnova',
    'appium:appActivity': 'com.vednova.classnova.MainActivity',
    'appium:appWaitActivity': '*',
    'appium:noReset': true,
    'appium:newCommandTimeout': 3600
  }
};