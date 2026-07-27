const { Builder, By } = require('selenium-webdriver');
require('chromedriver');

(async function navigationTest() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {

        // Open Website
        await driver.get('http://127.0.0.1:8080/');
        await driver.manage().window().maximize();

        // Navigate to About Section
        await driver.findElement(By.css('a[href="#about"]')).click();
        let about = await driver.findElement(By.id('about'));
        console.log("✅ About section is visible");

        // Navigate to Projects Section
        await driver.findElement(By.css('a[href="#projects"]')).click();
        let projects = await driver.findElement(By.id('projects'));
        console.log("✅ Projects section is visible");

        // Navigate to Contact Section
        await driver.findElement(By.css('a[href="#contact"]')).click();
        let contact = await driver.findElement(By.id('contact'));
        console.log("✅ Contact section is visible");

    } catch (error) {

        console.log("❌ Test Failed");
        console.log(error);

    } finally {

        await driver.quit();

    }

})();