import { test, expect } from '@playwright/test';

test.describe('Plan & Schedule', () => {
  // Helper to navigate to the Plan & Schedule page
  const goToPlanPage = async (page) => {
    await page.goto('http://127.0.0.1:5151/v3#plan');
    await expect(page).toHaveURL('http://127.0.0.1:5151/v3#plan');
  };

  test('TC-001: Schedule a day with available slots', async ({ page }) => {
    await goToPlanPage(page);

    // Click the "Sun 6 4 slots" button
    const sunButton = page.getByRole('button', { name: 'Sun 6 4 slots' });
    await sunButton.click();

    // TODO: verify that the day is visually selected (no locator captured)

    // Click the "+" button three times
    const plusButton = page.getByRole('button', { name: '+' });
    for (let i = 0; i < 3; i++) {
      await plusButton.click();
    }

    // Click the "Schedule Sun 6" button
    const scheduleButton = page.locator('#sched');
    await scheduleButton.click();

    // TODO: assert that a success message appears (locator not captured)
  });

  test('TC-002: Adjust slot count using minus after increment', async ({ page }) => {
    await goToPlanPage(page);

    // Click the "Sat 5 13 slots" button
    const satButton = page.getByRole('button', { name: 'Sat 5 13 slots' });
    await satButton.click();

    // TODO: verify that the day is visually selected (no locator captured)

    // Click the "+" button twice
    const plusButton = page.getByRole('button', { name: '+' });
    for (let i = 0; i < 2; i++) {
      await plusButton.click();
    }

    // Click the "−" button once
    const minusButton = page.getByRole('button', { name: '−' });
    await minusButton.click();

    // TODO: assert that the final slot count displayed is 1 (locator not captured)
  });

  test('TC-003: Attempt to schedule a day with no available slots', async ({ page }) => {
    await goToPlanPage(page);

    // Click the "Mon 7 empty" button
    const monButton = page.getByRole('button', { name: 'Mon 7 empty' });
    await monButton.click();

    // TODO: verify that the day is visually selected (no locator captured)

    // Click the "Schedule Sun 6" button
    const scheduleButton = page.locator('#sched');
    await scheduleButton.click();

    // TODO: assert that error message "No slots available for selected day" is displayed (locator not captured)
  });

  test('TC-004: Prevent incrementing beyond available slots', async ({ page }) => {
    await goToPlanPage(page);

    // Click the "Sat 5 13 slots" button
    const satButton = page.getByRole('button', { name: 'Sat 5 13 slots' });
    await satButton.click();

    // TODO: verify that the day is visually selected (no locator captured)

    // Click the "+" button fourteen times
    const plusButton = page.getByRole('button', { name: '+' });
    for (let i = 0; i < 14; i++) {
      await plusButton.click();
    }

    // TODO: assert that slot count never exceeds 13 and that a warning "Maximum slots reached" appears (locator not captured)
  });

  test('TC-005: Boundary test: increment to maximum slot count', async ({ page }) => {
    await goToPlanPage(page);

    // Click the "Sat 5 13 slots" button
    const satButton = page.getByRole('button', { name: 'Sat 5 13 slots' });
    await satButton.click();

    // TODO: verify that the day is visually selected (no locator captured)

    // Click the "+" button thirteen times
    const plusButton = page.getByRole('button', { name: '+' });
    for (let i = 0; i < 13; i++) {
      await plusButton.click();
    }

    // Click the "+" button once more and verify no change / button disabled
    await plusButton.click();

    // TODO: verify that slot count remains 13
    // Attempt to verify that the "+" button is disabled after reaching max
    await expect(plusButton).toBeDisabled();
  });
});
