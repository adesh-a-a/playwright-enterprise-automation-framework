// Test script using Page Object Model
import { test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test("test", async ({ page })    => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("26adesh549@agentforce.com");
    await loginPage.fillPassword("Playwright#01");

    const homePage = await loginPage.clickLoginButton();
    await homePage.expectServiceTitleToBeVisible();

});