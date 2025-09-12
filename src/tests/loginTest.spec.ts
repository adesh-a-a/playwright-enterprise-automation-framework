// Test script using Page Object Model
import { test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";
//import { skip } from "node:test";
import logger from "../utils/LoggerUtil";
//import { decrypt, encrypt } from "../utils/CryptojsUtil";
//import { encryptEnvFile } from "../utils/EncryptEnvFile";

//   test("test", async ({ page })    => {

//     const loginPage = new LoginPage(page);
//     await loginPage.navigateToLoginPage();
//     await loginPage.fillUsername(decrypt(process.env.userid!));
//     await loginPage.fillPassword(decrypt(process.env.password!));
//     const homePage = await loginPage.clickLoginButton();
//     await homePage.expectServiceTitleToBeVisible();
//     logger.info("Test for login is completed")
// });

// test.skip("Sample env test", async ({ page }) => {
//     const plaintext = 'Hello, Groot!';
//     const encryptedText = encrypt(plaintext);
//     console.log('SALT:', process.env.SALT);
//     console.log('Encrypted:', encryptedText);
//     const decryptedText = decrypt(encryptedText);
//     console.log('Decrypted:', decryptedText);
//     encryptEnvFile();

// });

import { encryptEnvFile } from "../utils/EncryptEnvFile";
import { decrypt, encrypt } from "../utils/CryptojsUtil";
test("Sample env test", async () => {
    const plaintext = 'Hello, Mars!';
   const encryptedText = encrypt(plaintext);
    console.log('SALT:', process.env.SALT);
    console.log('Encrypted:', encryptedText);
    const decryptedText = decrypt(encryptedText);
    console.log('Decrypted:', decryptedText);
    encryptEnvFile();
  // console.log(decrypt("U2FsdGVkX197mBdFhci0yNUxOudsGfcL4w5q9pV2n18JctWJ3ya5USIkbuPXjyd8"));
})