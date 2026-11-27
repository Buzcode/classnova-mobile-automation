class HomeScreen {
  // Selectors
  get attendanceTab() {
    return $('~Attendance');
  }

  get homeworkTab() {
    return $('~Homework');
  }

  get profileTab() {
    return $('~Profile');
  }

  // Actions
  async openAttendance() {
    await this.attendanceTab.waitForDisplayed({ timeout: 10000 });
    await this.attendanceTab.click();
  }

  async isAttendanceTabVisible() {
    return await this.attendanceTab.isDisplayed();
  }
}

module.exports = new HomeScreen();