import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# ----------------------------------------------------------------------
# Fixture
# ----------------------------------------------------------------------
@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless")
    driver = webdriver.Chrome(options=options)
    driver.implicitly_wait(5)
    yield driver
    driver.quit()


# ----------------------------------------------------------------------
# Helper to navigate to the Plan & Schedule page
# ----------------------------------------------------------------------
def go_to_plan_page(driver):
    driver.get("http://127.0.0.1:5151/v3#plan")
    # Ensure the page is loaded by waiting for a known day button
    WebDriverWait(driver, 10).until(
        EC.presence_of_element_located(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)")
        )
    )


# ----------------------------------------------------------------------
# TC-001: Schedule a day with available slots
# ----------------------------------------------------------------------
def test_TC_001_schedule_day_with_available_slots(driver):
    go_to_plan_page(driver)

    # Click the "Sun 6 4 slots" button
    sun_button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(2)")
        )
    )
    sun_button.click()

    # Click the "+" button three times
    plus_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)")
        )
    )
    for _ in range(3):
        plus_btn.click()

    # Click the "Schedule Sun 6" button
    schedule_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable((By.ID, "sched"))
    )
    schedule_btn.click()

    # TODO: Verify that the day is selected (no locator captured)
    # TODO: Verify slot count is 3 (no locator captured)
    # TODO: Verify success message appears (no locator captured)


# ----------------------------------------------------------------------
# TC-002: Adjust slot count using minus after increment
# ----------------------------------------------------------------------
def test_TC_002_adjust_slot_count_using_minus(driver):
    go_to_plan_page(driver)

    # Click the "Sat 5 13 slots" button
    sat_button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)")
        )
    )
    sat_button.click()

    # Click the "+" button twice
    plus_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)")
        )
    )
    for _ in range(2):
        plus_btn.click()

    # Click the "−" button once
    minus_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(1)")
        )
    )
    minus_btn.click()

    # TODO: Verify final slot count is 1 (no locator captured)


# ----------------------------------------------------------------------
# TC-003: Attempt to schedule a day with no available slots
# ----------------------------------------------------------------------
def test_TC_003_schedule_day_with_no_slots(driver):
    go_to_plan_page(driver)

    # Click the "Mon 7 empty" button
    mon_button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(3)")
        )
    )
    mon_button.click()

    # Click the "Schedule Sun 6" button (same schedule button used for all days)
    schedule_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable((By.ID, "sched"))
    )
    schedule_btn.click()

    # TODO: Verify error message "No slots available for selected day" is displayed (no locator captured)


# ----------------------------------------------------------------------
# TC-004: Prevent incrementing beyond available slots
# ----------------------------------------------------------------------
def test_TC_004_prevent_increment_beyond_available(driver):
    go_to_plan_page(driver)

    # Click the "Sat 5 13 slots" button
    sat_button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)")
        )
    )
    sat_button.click()

    # Click the "+" button fourteen times
    plus_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)")
        )
    )
    for _ in range(14):
        plus_btn.click()

    # TODO: Verify slot count never exceeds 13 (no locator captured)
    # TODO: Verify warning "Maximum slots reached" appears (no locator captured)


# ----------------------------------------------------------------------
# TC-005: Boundary test: increment to maximum slot count
# ----------------------------------------------------------------------
def test_TC_005_boundary_increment_to_maximum(driver):
    go_to_plan_page(driver)

    # Click the "Sat 5 13 slots" button
    sat_button = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(1)")
        )
    )
    sat_button.click()

    # Click the "+" button thirteen times
    plus_btn = WebDriverWait(driver, 10).until(
        EC.element_to_be_clickable(
            (By.CSS_SELECTOR,
             "div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)")
        )
    )
    for _ in range(13):
        plus_btn.click()

    # Click the "+" button once more
    plus_btn.click()

    # TODO: Verify slot count remains 13 (no locator captured)
    # TODO: Verify the "+" button is disabled or no change occurs (no locator captured)
