
import fs from 'fs';
import path from 'path';

export function readTestData<T>(fileName: string): T {
  const filePath = path.resolve(__dirname, '..', 'testdata', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

