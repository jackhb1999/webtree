import puppeteer from 'puppeteer';

// @ts-ignore
export async function add() {


// Or import puppeteer from 'puppeteer-core';

// Launch the browser and open a new blank page.
    const browser1 = await puppeteer.launch({headless: false,});
    const browser2 = await puppeteer.launch({headless: false,});
    const context1 = await browser1.createBrowserContext();
    const context2 = await browser2.createBrowserContext();
    const page = await context1.newPage();

// Navigate the page to a URL.
    await page.goto('https://baidu.com/');

// Set screen size.
//     await page.setViewport({width: 1080, height: 1024});

// Open the search menu using the keyboard.
    await page.keyboard.press('/');

// Type into search box using accessible input name.
//     await page.locator('::-p-aria(Search)').fill('automate beyond recorder');

// Wait and click on first result.
//     await page.locator('.devsite-result-item-link').click();

// Locate the full title with a unique string.
//     const textSelector = await page
//         .locator('::-p-text(Customize and automate)')
//         .waitHandle();
//     const fullTitle = await textSelector?.evaluate(el => el.textContent);

    const page2 = await context2.newPage();

// Navigate the page to a URL.
    await page2.goto('https://baidu.com/');


// Open the search menu using the keyboard.
    await page2.keyboard.press('/');
    // await browser2.close();


// Print the full title.
//     console.log('The title of this blog post is "%s".', fullTitle);

    // await browser1.close();
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
    add().then();
}
