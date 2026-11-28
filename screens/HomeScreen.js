class HomeScreen {
  // Uses contains() to match React Native tab labels like "Attendance, tab, 2 of 4"
  get attendanceTab() {
    return $('//*[contains(@content-desc, "Attendance") or contains(@text, "Attendance")]');
  }

  get homeworkTab() {
    return $('//*[contains(@content-desc, "Homework") or contains(@text, "Homework")]');
  }

  get profileTab() {
    return $('//*[contains(@content-desc, "Profile") or contains(@text, "Profile")]');
  }

  // Actions
  async openAttendance() {
    console.log('Searching for Attendance tab on screen...');
    await this.attendanceTab.waitForDisplayed({ timeout: 12000 });
    console.log('Attendance tab found! Tapping...');
    await this.attendanceTab.click();
  }
}

module.exports = new HomeScreen();