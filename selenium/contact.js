const { Builder, By, until } = require('selenium-webdriver');
require('chromedriver');

(async function contactTest() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {

        // Open Website
        await driver.get('http://127.0.0.1:8080/');
        await driver.manage().window().maximize();

        // Scroll to Contact Section
        const contact = await driver.findElement(By.id('contact'));
        await driver.executeScript("arguments[0].scrollIntoView();", contact);

        // Fill Contact Form
        await driver.findElement(By.id('name')).sendKeys('Swera Zahid');
        await driver.findElement(By.id('email')).sendKeys('swera@test.com');
        await driver.findElement(By.id('subject')).sendKeys('Internship Opportunity');
        await driver.findElement(By.id('message')).sendKeys('This is a Selenium automation testing message.');

        // Submit Form
        await driver.findElement(By.css('button[type="submit"]')).click();

        // Verify Success Message
        await driver.wait(until.elementLocated(By.id('form-status')), 5000);

        const status = await driver.findElement(By.id('form-status'));
        const text = await status.getText();

        console.log("✅ Form Submitted Successfully");
        console.log(text);

    } catch (error) {

        console.log("❌ Test Failed");
        console.log(error);

    } finally {

        await driver.quit();

    }

})();