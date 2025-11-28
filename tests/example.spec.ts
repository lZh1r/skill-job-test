import { test, expect } from '@playwright/test';

test.describe("unauthorized", () => {
    test('redirects to login', async ({ page }) => {
        await page.goto('http://localhost:5173/');
    
        await expect(page.getByText(/Login/)).toBeVisible();
    });
    test('login works', async ({ page }) => {
        await page.goto('http://localhost:5173/auth');
        
        await expect(page.getByText("Login")).toBeVisible();
        
        await page.getByPlaceholder("Email").fill("123@gmail.com");
        await page.getByPlaceholder("Password").fill("123");
        
        await page.getByText(/Login/).click();
        
        await page.waitForURL("http://localhost:5173/", {timeout: 10000});
        await expect(page.getByText(/My Role/)).toBeVisible();
    });
});

