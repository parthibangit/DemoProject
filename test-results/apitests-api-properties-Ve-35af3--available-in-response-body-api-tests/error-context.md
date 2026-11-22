# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apitests\api-properties.spec.ts >> Verify the property available in response body
- Location: tests\apitests\api-properties.spec.ts:26:5

# Error details

```
Error: Given 'Blue To' not matching with available value on following path: '[object Object]'

expect(received).toHaveProperty(path, value)

Expected path: "name"

Expected value: "Blue To"
Received value: "Blue Top"
```

# Test source

```ts
  1  | import { expect, APIResponse } from "@playwright/test";
  2  | 
  3  | export default class Assertion {
  4  | 
  5  |     static verifyStatusCode(response: any, statusCode: number) {
  6  |         expect(response.status(), 'Status code does not matched...').toBe(statusCode);
  7  |     };
  8  | 
  9  |     static verifyPropertyExists(fieldPath: any, fieldName: string) {
  10 |         expect(fieldPath, `Given ${fieldName} not available on following path: ${fieldPath}`).toHaveProperty(fieldName);
  11 |     };
  12 | 
  13 |     static verifyPropertyExistsWithValue(fieldPath: any, fieldName: string, fieldValue: any) {
> 14 |         expect(fieldPath, `Given '${fieldValue}' not matching with available value on following path: '${fieldPath}'`).toHaveProperty(fieldName, fieldValue);
     |                                                                                                                        ^ Error: Given 'Blue To' not matching with available value on following path: '[object Object]'
  15 |     };
  16 | }
```