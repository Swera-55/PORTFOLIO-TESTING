const { Builder, By, until } = require('selenium-webdriver');
require('chromedriver');

(async function homeTest() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {

        // Open Website
        await driver.get('http://127.0.0.1:8080/');

        // Maximize Browser
        await driver.manage().window().maximize();

        // Verify Page Title
        await driver.wait(until.titleIs('Swera Zahid | Software Quality Assurance Intern'), 5000);

        // Verify Home Section
        const home = await driver.findElement(By.id('home'));
        console.log("✅ Home section is visible");

        // Verify Hire Me Button
        const hireMe = await driver.findElement(By.linkText('Hire Me'));
        console.log("✅ Hire Me button found");

    } catch (error) {

        console.log("❌ Test Failed");
        console.log(error);

    } finally {

        await driver.quit();

    }

})();