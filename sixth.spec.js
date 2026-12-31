const {test, expect} = require('@playwright/test');
const path = require('path');
const fs = require('fs');
test.setTimeout(90000);

test('student assignment upload', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.waitForTimeout(4000);
    console.log('student assignmnet portal opened successfully');


const filepath = path.join(__dirname,'..','Assignment.pdf');
fs.writeFileSync(filepath, 'My web automation assignment.');

await page.locator('#file-upload').setInputFiles(filepath);
await page.waitForTimeout(3000);
console.log('assignment submited');

await page.locator('#file-submit').click();
await page.waitForTimeout(3000);

await expect(page.locator('h3')).toHaveText('File Uploaded!');
await expect(page.locator('#uploaded-files')).toHaveText('Assignment.pdf');
console.log('Assignment submitted');


await page.goto('https://the-internet.herokuapp.com/download');
await page.waitForTimeout(3000);
console.log('study material opened');

const downloadpromise = page.waitForEvent('download');
await page.getByText('some-files.txt',{exact:true}).click();
const download = await downloadpromise;
await page.waitForTimeout(3000);

const downloadPath = path.join(__dirname,'..','downloads');
fs.mkdirSync(downloadPath,{recursive:true});
const fileName = download.suggestedFilename();
const saveFilepath = path.join(downloadPath,filename);
await download.saveAs(savedfilepath);

expect(fs.existsSync(savedfilepath)).toBeTruthy();
expect(fs.statSync(savedFilepath).size).toBeGreaterThan(0);
console.log('downloaded');
console.log('downloaded File:',filename);

} )
