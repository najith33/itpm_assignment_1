const { test, expect } = require('@playwright/test');

test('Neg_Fun_0001 - Unit of measurement formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('bike 80 kmh vehathula pohuthu');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('80 kmh');

  expect(value).toContain('கம்ஹ்');
  expect(value).toContain('௮௦'); 
});

test('Neg_Fun_0002 - Brand name sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('Azuz laptop speed aa irukku');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('Azuz laptop speed ');

  expect(value).toContain('அஸுஸ்');
  expect(value).toContain('லேப்டாப்');
  expect(value).toContain('ஸ்பீட்'); 
});

test('Neg_Fun_0003 - Question sentence loses interrogative form', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('naalaikki lecture poviya?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('lecture');

  expect(value).toContain('லேகிடுறே');
});

test('Neg_Fun_0004 - Volume unit formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('enakku 500 ml  milk packet venum');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('500 ml');

  expect(value).toContain('௫௦௦');
  expect(value).toContain('மேல்'); 
});

test('Neg_Fun_0005 - english abriviation', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('Prof. kitta pesunhiya?');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('Prof.');

  expect(value).toContain('ப்ரோபி.');
   
});

test('Neg_Fun_0006 - Number-only input', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('1234567890');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('1234567890');

  expect(value).toContain('௧௨௩௪௫௬௭௮௯௦'); 
});

test('Neg_Fun_0007 - Brand name sentence', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('Istagram la reels anuppinen');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('Instagram  reels');

  expect(value).toContain('இஸ்டாக்ராம்');
  expect(value).toContain('ரீலிஸ்'); 
});

test('Neg_Fun_0008 - Technical term converted incorrectly', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('Server Down aahiduchi');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('Server Down');

  expect(value).toContain('சர்வர்');
  expect(value).toContain('டோவ்ன்'); 
});

test('Neg_Fun_0009 - Volume unit formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();
  
  await inputBox.type('naan piranthathu 2001-04-08 anru 3.5kg irunthathu thagavum 2 ndu maatham aahum pothu innam 2kg kutanumdu sonnagga. ');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('2001-04-08 3.5kg 2 ');

  expect(value).toContain('௨௦௦௧-௦௪-௦௮');
  expect(value).toContain('3.5kg'); 
  expect(value).toContain('௨');
});

test('Neg_Fun_0010 - Unit of measurement formatting issue', async ({ page }) => {
  await page.goto('https://tamil.changathi.com/');

  const inputBox = page.locator('textarea').first();

  await inputBox.type('Thanni 2 litre vaanganum');
  await page.keyboard.press('Space');
  await page.waitForTimeout(1000);

  const value = await inputBox.inputValue();

  
  expect(value).not.toContain('2 litre');

  expect(value).toContain('௨');
  expect(value).toContain('லிட்டர்'); 
});
