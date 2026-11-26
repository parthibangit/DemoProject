import { test } from '../../src/custom-fixtures/MergeFixtures.ts';
import { fetchLoginJsonFile } from '../../src/utils/fileUtils.ts';

/* If we enable the parallel mechanism, 
   then data driven test will run parallely too based on the available workers.
*/

// If any one the test fails, following steps will be skipped and mark as skipped in test report.
test.describe.configure({
    mode: 'serial',
})

fetchLoginJsonFile().forEach(value => {

    test(`User login with incorrect email as ${value.username}`, { tag: "@datadriven" }, async ({ loginPage }) => {
        loginPage.goToLoginPage(process.env.TEST_URL || '');
        loginPage.login(value.username, value.password);
    });
})