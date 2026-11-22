import {expect, test, Response} from '@playwright/test';

/** This is useful when we want to verify backend api call after clicking any button on UI.
 **/
test('Wait for the response - Recommended approach', async({page}) => {

   await page.goto('https://practice-automation.com');

   
   const [response] = await Promise.all([
      page.waitForResponse(res => res.url().includes('/form-fields/') && res.status() === 200),
      page.locator("//a[text()='Form Fields']").click(),
   ]);

   const responseBody = await response.json();
   console.log(responseBody);
});

/**
 * This is useful when want to monitoror logging the backend api calls in background when we loading the page
 */
test('Wait for the all response', async({page}) => {

   const arrayResponse: Response[] = []

   page.on('response', (response) => {
      if(response.url().includes('/form-fields/') && response.status() === 200) {
         arrayResponse.push(response)
      }
   });

   await page.goto('https://practice-automation.com');
   await page.locator("//a[text()='Form Fields']").click();

   expect(arrayResponse.length).toBeGreaterThan(0);
   console.log(arrayResponse)  

});

test('Wait for the request information', async({page}) => {

   await page.goto('https://practice-automation.com');

   const [response] = await Promise.all([
      page.waitForRequest(request => request.url().includes('**/form-fields/') && request.method() === 'GET'),
   ])

   page.getByRole('button', {name: 'Raise a request'}).click()

});