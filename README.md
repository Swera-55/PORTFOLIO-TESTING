## firstly install node.js in window
then verify installation 
through these commands
node -v
npm -v

## playwright

Portfolio-Testing/
│── index.html
│── css/
│── js/
│── images/
│── tests/
│     home.spec.js
│     contact.spec.js
│     responsive.spec.js
│── playwright.config.js
│── package.json
 commands
 npm init -y
 npm install -D @playwright/test
 npx playwright install
 npx playwright init
 npx playwright test --init
 ─ tests
│     ├── home.spec.js
│     ├── navigation.spec.js
│     ├── contact.spec.js
│     └── responsive.spec.js
    save the test cases code then run commands
   npx playwright test
   npx playwright show-report

## cypress
npm install cypress --save-dev
npx cypress open
E2E Testing/Component Testing
chrome/edge
Cypress window New Spec par click 
cypress
└── e2e
    ├── home.cy.js
    ├── navigation.cy.js
    ├── contact.cy.js
    └── responsive.cy.js
    Matlab Cypress file:///C:/portfolio-testing/index.html open hi nahi karta
    npx live-server
    http://127.0.0.1:8080/
    npx cypress run

## selenium
npm install selenium-webdriver
npm install chromedriver
selenium
├── home.js
├── navigation.js
└── contact.js
chrome --version
npm uninstall chromedriver
npm install chromedriver@150
node selenium/home.js
node selenium/navigation.js

## ROBOT FRAMEWORK 
chck python 
python --version
python -m pip --version
python -m pip install robotframework
python -m robot --version
robot
└── home.robot
python -m robot --version


## POSTMAN USE FOR API TESTING

Postman was used for API testing and collections were exported separately
GET All Posts
POST Create Post
PUT Update Post
DELETE Post
GET Invalid Post (Negative)
GET Single Post
PATCH Update Title
Create Invalid Post