import {test, expect} from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

test('Set up api token/cookie to use across all the scripts', async({request}) => {

    const responseBody = await request.post('baseurl', {

        data: {
          username: 'parthiban',
          password: 'password'
        }
    });
    expect(responseBody.status()).toBe(200);
    await request.storageState({path: 'jsonFilePath'});
});

test('Set up api token to use across all the scripts', async({request}) => {

    const responseBody = await request.post('baseurl', {

        data: {
          username: 'parthiban',
          password: 'password'
        }
    });
    expect(responseBody.status()).toBe(200);

    const response = await responseBody.json();
    let token = response.token;

  // 3. Save/Update the token in the .env file
  const envPath = path.resolve(__dirname, `.env.${process.env.ENV}`);
  let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf-8') : '';

  const tokenLine = `API_TOKEN=${token}`;
  if (envContent.match(/^API_TOKEN=.*/m)) {
    // Replace existing API_TOKEN line
    envContent = envContent.replace(/^API_TOKEN=.*/m, tokenLine);
  } else {
    // Append API_TOKEN to the end of the file
    envContent += `${envContent.endsWith('\n') || envContent === '' ? '' : '\n'}${tokenLine}\n`;
  }

  fs.writeFileSync(envPath, envContent, 'utf-8');

  // Also set it on the current process so workers inherit it immediately
  process.env.API_TOKEN = token;
})