import { Fyo } from 'fyo';
import { createIndianRecords } from './in/in';
import { createChineseRecords } from './cn/cn';

export async function createRegionalRecords(country: string, fyo: Fyo) {
  if (country === 'India') {
    await createIndianRecords(fyo);
  }

  if (country === 'China') {
    await createChineseRecords(fyo);
  }

  return;
}
