import { test, expect} from '@playwright/test';

test('Customer Portal Login Page Layout Test', async ( {page} ) => 
    {
        await page.goto('http://customerportal.com:3001/');
        await expect(page.locator('.login__logo')).toBeVisible();
        await expect(page.locator('.img-fluid')).toBeVisible();
        await expect(page.locator('.login__title')).toHaveText("Welcome Back!");
        await expect(page.locator('.login__description')).toHaveText("Enter your username and password to sign in");
        const loginFormContent = await page.locator('.login__form').textContent();
        await expect(loginFormContent).toContain("Username");
        await expect(loginFormContent).toContain("Password");
        await expect(loginFormContent).toContain("Sign In");
        await expect(page.locator('.footer__copyright')).toHaveText("© 2025 ConfienceTM All Rights Reserved.");
        const footerContent = await page.locator('.footer__links').textContent();
        await expect(footerContent).toContain("Privacy");
        await expect(footerContent).toContain("Cookie Settings");
    });

test('Customer Portal Successful Login Test', async ( {page} ) => 
    {
        await page.goto('http://customerportal.com:3001/');
        await page.locator("input[type*='email']").fill("abuser1");
        await page.locator("input[type*='password']").fill("Confience@123");
        await page.locator(".login__submit").click();
        await page.waitForURL('**/orders');
        await expect(page.url()).toContain("/orders");
    });    

test('Customer Portal Failure Login Test', async ( {page} ) => 
    {
        await page.goto('http://customerportal.com:3001/');
        await page.locator("input[type*='email']").fill("abuser1");
        await page.locator("input[type*='password']").fill("Confience");
        await page.locator(".login__submit").click();
        await expect(page.getByText("Invalid username or password")).toBeVisible();
    });     

test.only("Create Request", async ( {page} )=>
    {
        await page.goto('http://customerportal.com:3001/');
        await page.locator("input[type*='email']").fill("abuser1");
        await page.locator("input[type*='password']").fill("Confience@123");
        await page.locator(".login__submit").click();
        await page.waitForURL('**/orders');

        await page.locator(".create-btn").click();
        await page.locator(".form-input").nth(0).fill("123");

        await page.locator(".form-input").nth(2).selectOption("WV-Testing-01");
        await page.locator(".form-input").nth(5).selectOption("Rush");

        //.text area is not working
        await page.locator(".text-area").fill("test comments-special instructions");
        await page.getByPlaceholder("Please use this area to enter in spaecial instructions, specific external lab requests, special preparations, sample storage requirements, etc......")
        .fill("test comments-special instructions");

        await page.locator(".next-btn").click();
        
        await page.locator(".form-input").nth(0).selectOption("Pseudo Product");
        await page.locator(".add-sample-btn").click();
        await page.locator(".next-btn").click();

        
        await page.pause();

    });    