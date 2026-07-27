*** Settings ***
Library    SeleniumLibrary

*** Variables ***
${URL}      http://127.0.0.1:8080/
${BROWSER}  Chrome

*** Test Cases ***
Verify Portfolio Home Page
    Open Browser    ${URL}    ${BROWSER}
    Maximize Browser Window
    Title Should Be    Swera Zahid | Software Quality Assurance Intern
    Page Should Contain    Hire Me
    Close Browser