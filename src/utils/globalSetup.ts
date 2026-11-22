import fs from 'fs';
import { FullConfig } from '@playwright/test';


// Helper function to wipe the directory contents safely
export default async function clearDirectory(config: FullConfig) {
  const paths: readonly string[] = ['reports', 'downloads']
  paths.forEach(dirPath => {
    if (config.shard === null || config.shard.current === 1) {
        fs.rmSync(dirPath, { recursive: true, force: true });
        console.log(`🧹 Cleared old allure cache at: ${dirPath}`);
    }
  })
  if(!config.shard || config.shard.current === 1) {
    fs.rmSync('blob-report', { recursive: true, force: true });
    console.log('🧹 Cleared old allure cache at: blob-report');
  } 
};
