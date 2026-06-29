import * as path from 'path';
import process from 'process';
import * as XLSX from 'xlsx';

export function readExcel(filePath: string, sheetName: string) {
    const resolvedPath = path.resolve(process.cwd(), filePath);
    const workbook = XLSX.readFile(resolvedPath);
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in ${resolvedPath}`);
    }

    const rows = XLSX.utils.sheet_to_json(worksheet, { defval: '' }) as Array<Record<string, string>>;

    return rows.map((row) => ({
        CardName: row.name || row.CardName || '',
        CardNumber: row.cardNumber || row.CardNumber || '',
        CVC: row.cvc || row.CVC || '',
        ExpMonth: row.expiryMonth || row.ExpMonth || '',
        ExpYear: row.expiryYear || row.ExpYear || ''
    }));
}