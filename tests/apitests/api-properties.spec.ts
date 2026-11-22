import {test, expect} from '@playwright/test';
import Assertion from '../../src/utils/assertUtils';

test.use({

    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {

    }
});

test('Verify the total length', {tag: '@FindLength'}, async({request}) => {

    const responseBody = await request.get('https://automationexercise.com/api/productsList')
    const response = await responseBody.json();
    expect(responseBody.status()).toBe(200);
    console.log(JSON.stringify(response, null, 2));
    
    // Using existing assert method to verify length
    expect(response.products).toHaveLength(34);

    // Using existing length property
    expect(response.products.length).toBe(34);
});

test('Verify the property available in response body', async({request}) => {

    const responseBody = await request.get('https://automationexercise.com/api/productsList');
    const response = await responseBody.json();
    expect(responseBody.status()).toBe(200);

    // verify first array of object contains the property called 'name'
    expect(response.products[0]).toHaveProperty('name');

    // verify first array of object contains the property called 'name' and the 'value'
    expect(response.products[0]).toHaveProperty('name', 'Blue Top');

    // verify first array of object not contains the property called 'name'
    expect(response.products[0]).not.toHaveProperty('dress name');

    // Verify each array of object contains the property called 'name'
    response.products.forEach((product: object) => {
        expect(product).toHaveProperty('name');
    });

    // Using framework ready assertion
    Assertion.verifyPropertyExistsWithValue(response.products[0], 'name', 'Blue To');
});