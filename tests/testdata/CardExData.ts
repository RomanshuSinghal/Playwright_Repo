import * as path from 'path';
import { readExcel } from '../../utils/ExcelReaderfile';
import { CardDataType } from '../../utils/cardDataType';
import process from 'process';

const excelData = readExcel(
  path.resolve(process.cwd(), 'tests/testdata/Card_Details.xlsx'),
  'sheet1'
) as CardDataType[];

export const cardDataex = {
  validCardData: excelData?.[0] ?? undefined
};