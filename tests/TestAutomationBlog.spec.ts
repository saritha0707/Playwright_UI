
import { test, expect } from '@playwright/test';

test('Verify Home Page', async ({ page }) =>
{

await page.goto("https://testautomationpractice.blogspot.com/#");

//name
await page.locator("#name").fill("Saritha Chilakalapudi");

//Email
await page.getByPlaceholder("Enter EMail").fill("sarithavedantham@gmail.com");
//Phone
await page.locator("#phone").fill("9963683036");
//Address
await page.locator("#textarea").fill("Kukatpally");


//radio button - gender
const gender = page.locator('input[type="radio"][value="female"]'); 
await gender.check();

await expect(gender).toBeChecked();

//checkbox - Days
const select_checkbox = page.locator('input.form-check-input[value="sunday"]');
await select_checkbox.check();

await expect(select_checkbox).toBeChecked();

//select country
await page.selectOption("#country",{label : "India"});

await expect(page.locator("#country")).toHaveValue("india");

//select color
await page.selectOption('#colors','red');
await expect(page.locator('#colors')).toHaveValue('red');

//select animal
await page.selectOption('#animals','cat');
await expect(page.locator('#animals')).toHaveValue('cat');


});