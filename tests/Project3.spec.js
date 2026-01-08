import {test,expect} from '@playwright/test'
import ExcelJS from 'exceljs'

test("Website login check",async({page})=>
{

    async function getCellValue()
 { 
    const workbook = new ExcelJS.Workbook(); 
    await workbook.xlsx.readFile('data/TestData.xlsx');
const worksheet = workbook.getWorksheet(1); 
const row = worksheet.getRow(); 
const cellValue = row.getCell(1).value;
console.log('Row 7, Cell 2 value:', cellValue);
 } 
 
 getCellValue();
  /*await page.goto("https://practicetestautomation.com/practice-test-login/")
  await page.locator("[name='username']").fill("student")
  await page.locator("input#password").fill("Password123")
  await page.locator(".btn").click()
  console.log(await page.locator(".post-title").textContent())
  await expect (page.locator(".post-title")).toHaveText(needexcel value here)*/
})



