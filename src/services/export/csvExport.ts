import Papa from 'papaparse';
import type { TableRow } from '@/types';

export function exportToCSV(data: TableRow[], filename: string = 'postural-analysis-results.csv'): void {
  const csv = Papa.unparse(data, {
    header: true,
    delimiter: ',',
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
