const { test, expect } = require('@playwright/test');

test('Pos_Fun_0001 - daily greeting phrase', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('epdi suham?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('epdi suham?');
});


test('Pos_Fun_0002 - simple daily usage sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('enakku velai irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('enakku velai irukku');
});


test('Pos_Fun_0003 - compound sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('velai mudichitten aana thookam varallla');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('velai mudichitten aana thookam varallla');
});


test('Pos_Fun_0004 - complex conditional sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('nee padithaal pass pannuvai');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('nee padithaal pass pannuvai');
});


test('Pos_Fun_0005 - imperative command', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('athai sei muthal');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('athai sei muthal');
});


test('Pos_Fun_0006 - negative sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('naan vara maatten.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('naan vara maatten.');
});


test('Pos_Fun_0007 - positive sentence phrase', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('intha sappadu nalla irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('intha sappadu nalla irukku');
});


test('Pos_Fun_0008 - informal word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('dei fast aa vaa');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('dei fast aa vaa');
});


test('Pos_Fun_0009 - polite request sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('thayavu seidhu indha file anuppunga.');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('thayavu seidhu indha file anuppunga.');
});


test('Pos_Fun_0010 - frequently used day-to-day expression', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('naan saptutu vaaren');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('naan saptutu vaaren');
});

test('Pos_Fun_0011 - phrase pattern sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('veeta poittu vaaren');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('veeta poittu vaaren');
});

test('Pos_Fun_0012 - negative pattern word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('naan vara matten');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('naan vara matten');
});

test('Pos_Fun_0013 - multi line word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('nan pirahu seithu thaaren');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('nan pirahu seithu thaaren');
});

test('Pos_Fun_0014 - repeated emphasis words', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('thirumba thirumba sonnaan');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('thirumba thirumba sonnaan');
});

test('Pos_Fun_0015 - multiple space word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('Naan kulikka poren');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('naan kulikka poren');
});

test('Pos_Fun_0016 - plural word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('pengal senraargal');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('pengal senraargal');
});

test('Pos_Fun_0017 - a response word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('aam unmaithan');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('aam unmaithan');
});

test('Pos_Fun_0018 - a greeting word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('appa suhama?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('appa suhama?');
});

test('Pos_Fun_0019 - mixed language sentence with brand term', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('enakku normal message pannunga');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('enakku normal message pannunga');
});

test('Pos_Fun_0020 - word without space', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('sapdavanthiya?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('sapdavanthiya?');
});

test('Pos_Fun_0021 - pharagraph word', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('mananilai paathukaappu enbathu miguvum mukkiyamaanathu. pala maanavargal thandaiye theriyaamal kavalaiyil irukiraargal. avargalukku udhavuuvathe engal latchiyam. neengalum idhil pangu kollalaam');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('mananilai paathukaappu enbathu miguvum mukkiyamaanathu. pala maanavargal thandaiye theriyaamal kavalaiyil irukiraargal. avargalukku udhavuuvathe engal latchiyam. neengalum idhil pangu kollalaam');
});

test('Pos_Fun_0022 - frequently used day-to-day expression', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('enakku romba kalaippa irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('enakku romba kalaippa irukku');
});

test('Pos_Fun_0023 - Preserve line breaks in multi-line input', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('nee enga naan velyaala nikken');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('nee enga naan velyaala nikken');
});

test('Pos_Fun_0024 - Informal phrasing', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('dai enna saira?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  expect(value).not.toContain('dai enna saira?');
});



