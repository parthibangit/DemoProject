import { expect, APIResponse } from "@playwright/test";

export default class Assertion {

    static verifyStatusCode(response: any, statusCode: number) {
        expect(response.status(), 'Status code does not matched...').toBe(statusCode);
    };

    static verifyPropertyExists(fieldPath: any, fieldName: string) {
        expect(fieldPath, `Given '${fieldName}' not available`).toHaveProperty(fieldName);
    };

    static verifyPropertyExistsWithValue(fieldPath: any, fieldName: string, fieldValue: any) {
        expect(fieldPath, `Given '${fieldValue}' not matching with available value`).toHaveProperty(fieldName, fieldValue);
    };
}