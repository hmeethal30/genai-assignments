const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

let driver;

describe('Plan & Schedule Tests', function () {
  this.timeout(30000);

  before(async () => {
    driver = await new Builder().forBrowser('chrome').build();
    // Directly open the Plan & Schedule page
    await driver.get('http://127.0.0.1:5151/v3#plan');
  });

  after(async () => {
    await driver.quit();
  });

  // TC-001: Schedule a day with available slots
  it('TC-001: Schedule a day with available slots', async () => {
    // Click the "Sun 6 4 slots" button
    const sunBtn = await driver.wait(
      until.elementLocated(
        By.css('div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(2)')
      ),
      5000
    );
    await sunBtn.click();

    // Click the "+" button three times
    const plusBtn = await driver.wait(
      until.elementLocated(By.css('div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)')),
      5000
    );
    for (let i = 0; i < 3; i++) {
      await plusBtn.click();
    }

    // Click the "Schedule Sun 6" button
    const scheduleBtn = await driver.wait(until.elementLocated(By.id('sched')), 5000);
    await scheduleBtn.click();

    // TODO: verify success message appears
    // TODO: verify slot count for Sun 6 is 3
  });

  // TC-002: Adjust slot count using minus after increment
  it('TC-002: Adjust slot count using minus after increment', async () => {
    // Click the "Sat 5 13 slots" button
    const satBtn = await driver.wait(
      until.elementLocated(
        By.css('div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)')
      ),
      5000
    );
    await satBtn.click();

    // Click the "+" button twice
    const plusBtn = await driver.wait(
      until.elementLocated(By.css('div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)')),
      5000
    );
    for (let i = 0; i < 2; i++) {
      await plusBtn.click();
    }

    // Click the "−" button once
    const minusBtn = await driver.wait(
      until.elementLocated(By.css('div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(1)')),
      5000
    );
    await minusBtn.click();

    // TODO: verify final slot count for Sat 5 is 1
  });

  // TC-003: Attempt to schedule a day with no available slots
  it('TC-003: Attempt to schedule a day with no available slots', async () => {
    // Click the "Mon 7 empty" button
    const monBtn = await driver.wait(
      until.elementLocated(
        By.css('div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(3)')
      ),
      5000
    );
    await monBtn.click();

    // Click the "Schedule Sun 6" button
    const scheduleBtn = await driver.wait(until.elementLocated(By.id('sched')), 5000);
    await scheduleBtn.click();

    // TODO: verify error message "No slots available for selected day" is displayed
  });

  // TC-004: Prevent incrementing beyond available slots
  it('TC-004: Prevent incrementing beyond available slots', async () => {
    // Click the "Sat 5 13 slots" button
    const satBtn = await driver.wait(
      until.elementLocated(
        By.css('div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)')
      ),
      5000
    );
    await satBtn.click();

    // Click the "+" button fourteen times
    const plusBtn = await driver.wait(
      until.elementLocated(By.css('div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)')),
      5000
    );
    for (let i = 0; i < 14; i++) {
      await plusBtn.click();
    }

    // TODO: verify slot count never exceeds 13
    // TODO: verify warning "Maximum slots reached" appears
  });

  // TC-005: Boundary test: increment to maximum slot count
  it('TC-005: Boundary test: increment to maximum slot count', async () => {
    // Click the "Sat 5 13 slots" button
    const satBtn = await driver.wait(
      until.elementLocated(
        By.css('div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)')
      ),
      5000
    );
    await satBtn.click();

    // Click the "+" button thirteen times
    const plusBtn = await driver.wait(
      until.elementLocated(By.css('div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)')),
      5000
    );
    for (let i = 0; i < 13; i++) {
      await plusBtn.click();
    }

    // Click the "+" button once more
    await plusBtn.click();

    // TODO: verify slot count remains 13
    // TODO: verify the "+" button is disabled or no change occurs after reaching maximum
  });
});
