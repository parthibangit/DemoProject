import {test, expect} from '@playwright/test';
import Assertion from '../../src/utils/assertUtils';
import createRecordsJson from '../../src/api-objects/requestbody/CreateRecords.json';

test.use({

    ignoreHTTPSErrors: true,
    extraHTTPHeaders: {
        'x-api-key': process.env.API_KEY || ' ',
        'X-Reqres-Env': 'prod',
        'Content-Type': 'application/json'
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

test('Remove the field from request body and send the request', {tag: "@create"}, async ({ request }) => {

    // Using destructure pattern we can remove the field from json object
    const { data: { name, ...recordjsonPayload } } = createRecordsJson;
    console.log('name field removed from payload', recordjsonPayload)

    const recordsResponse = await request.post('https://reqres.in/api/collections/products/records?project_id=39033',
        { data: createRecordsJson}
    );

    // If payload does not have any required field, we should receive 400 from server
    expect(recordsResponse.status()).toBe(400);

});