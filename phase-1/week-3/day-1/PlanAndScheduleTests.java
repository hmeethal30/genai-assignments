import org.junit.jupiter.api.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.*;

import java.time.Duration;

public class PlanAndScheduleTests {

    private WebDriver driver;
    private WebDriverWait wait;

    @BeforeEach
    public void setUp() {
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @AfterEach
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    // TC-001: Schedule a day with available slots
    public void testScheduleDayWithAvailableSlots() {
        // Navigate to Plan & Schedule page
        driver.get("http://127.0.0.1:5151/v3#plan");

        // Step 1: Click the "Sun 6 4 slots" button
        By sunButton = By.cssSelector("div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(2)");
        wait.until(ExpectedConditions.elementToBeClickable(sunButton)).click();

        // TODO: verify that the day is selected (no locator or state information provided)

        // Step 2: Click the "+" button three times
        By plusButton = By.cssSelector("div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)");
        for (int i = 0; i < 3; i++) {
            wait.until(ExpectedConditions.elementToBeClickable(plusButton)).click();
        }

        // TODO: verify that slot count for Sun 6 increments to 3 (no element/value provided)

        // Step 3: Click the "Schedule Sun 6" button
        By scheduleButton = By.cssSelector("#sched");
        wait.until(ExpectedConditions.elementToBeClickable(scheduleButton)).click();

        // TODO: verify that a success message appears (no locator/text provided)

        // TODO: verify final expected result "Sun 6 is scheduled with 3 slots"
    }
}
