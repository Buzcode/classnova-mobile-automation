class HomeScreen {
  // Selectors for bottom navigation tabs
  get homeTab() {
    return $('~Home');
  }

  get attendanceTab() {
    return $('~Attendance');
  }

  get homeworkTab() {
    return $('~Homework');
  }

  get profileTab() {
    return $('~Profile');
  }

  // Navigation Actions
  async openHome() {
    console.log('[Action] Tapping Home tab...');
    await this.homeTab.waitForDisplayed({ timeout: 10000 });
    await this.homeTab.click();
    await driver.pause(1500);
  }

  async openAttendance() {
    console.log('[Action] Tapping Attendance tab...');
    await this.attendanceTab.waitForDisplayed({ timeout: 10000 });
    await this.attendanceTab.click();
    await driver.pause(1500);
  }

  async openHomework() {
    console.log('[Action] Tapping Homework tab...');
    await this.homeworkTab.waitForDisplayed({ timeout: 10000 });
    await this.homeworkTab.click();
    await driver.pause(1500);
  }

  async openProfile() {
    console.log('[Action] Tapping Profile tab...');
    await this.profileTab.waitForDisplayed({ timeout: 10000 });
    await this.profileTab.click();
    await driver.pause(1500);
  }
}

module.exports = new HomeScreen();