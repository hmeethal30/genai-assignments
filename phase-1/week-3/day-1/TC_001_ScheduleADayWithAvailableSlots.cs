using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Support.UI;
using System;

namespace AutomatedTests
{
    [TestFixture]
    public class TC_001_ScheduleADayWithAvailableSlots
    {
        private IWebDriver driver;
        private WebDriverWait wait;

        [SetUp]
        public void SetUp()
        {
            driver = new ChromeDriver();
            driver.Manage().Window.Maximize();
            wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
        }

        [TearDown]
        public void TearDown()
        {
            driver.Quit();
        }

        [Test]
        public void TC_001()
        {
            // Navigate to the Plan & Schedule page
            driver.Navigate().GoToUrl("http://127.0.0.1:5151/v3#plan");

            // Step 1: Click the "Sun 6 4 slots" button
            var sunButton = wait.Until(d => d.FindElement(By.CssSelector("div:nth-of-type(1) > div:nth-of-type(2) > div:nth-of-type(1) > button:nth-of-type(2)")));
            sunButton.Click();

            // TODO: Verify that the day is selected (no locator/state captured)
            // Example placeholder:
            // Assert.That(sunButton.GetAttribute("class"), Does.Contain("selected"));

            // Step 2: Click the "+" button three times
            var plusButton = wait.Until(d => d.FindElement(By.CssSelector("div:nth-of-type(4) > div:nth-of-type(1) > div > button:nth-of-type(2)")));
            for (int i = 0; i < 3; i++)
            {
                plusButton.Click();
            }

            // TODO: Verify that the slot count for Sun 6 increments to 3 (no element captured)
            // Example placeholder:
            // var slotCount = driver.FindElement(By.CssSelector("...")).Text;
            // Assert.That(slotCount, Is.EqualTo("3"));

            // Step 3: Click the "Schedule Sun 6" button
            var scheduleButton = wait.Until(d => d.FindElement(By.Id("sched")));
            scheduleButton.Click();

            // TODO: Verify that a success message appears (no locator captured)
            // Example placeholder:
            // var successMsg = wait.Until(d => d.FindElement(By.CssSelector(".toast-success"))).Text;
            // Assert.That(successMsg, Does.Contain("scheduled"));

            // TODO: Verify final expected result "Sun 6 is scheduled with 3 slots"
        }
    }
}
