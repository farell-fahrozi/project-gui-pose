import type { AnalysisResult, TableRow } from '@/types';
import Button from '../common/Button';
import { exportToCSV } from '@/services/export/csvExport';

interface ResultsTableProps {
  results: AnalysisResult[];
}

export default function ResultsTable({ results }: ResultsTableProps) {
  const generateTableData = (): TableRow[] => {
    const rows: TableRow[] = [];

    results.forEach((result) => {
      if (result.type === 'back_front_analysis') {
        rows.push(
          {
            komponen: 'Bahu',
            parameter: 'Perbedaan Tinggi',
            nilai: result.shoulderImbalanceMm.toFixed(1),
            satuan: 'mm',
            status: result.shoulderImbalanceMm < 10 ? 'Normal' : 'Tidak Normal',
            score: (result.score / 3).toFixed(1),
          },
          {
            komponen: 'Pinggul',
            parameter: 'Sudut Kemiringan',
            nilai: result.hipImbalanceMm.toFixed(1),
            satuan: 'mm',
            status: result.hipImbalanceMm < 10 ? 'Normal' : 'Tidak Normal',
            score: (result.score / 3).toFixed(1),
          },
          {
            komponen: 'Tulang Belakang',
            parameter: 'Sudut Kelengkungan',
            nilai: result.spineDeviationMm.toFixed(1),
            satuan: 'mm',
            status: result.spineDeviationMm < 15 ? 'Normal' : 'Tidak Normal',
            score: (result.score / 3).toFixed(1),
          }
        );
      } else {
        rows.push(
          {
            komponen: 'Kepala',
            parameter: 'Pergeseran',
            nilai: result.headShiftMm.toFixed(1),
            satuan: 'mm',
            status: result.headShiftMm < 20 ? 'Normal' : 'Tidak Normal',
            score: (result.score / 2).toFixed(1),
          },
          {
            komponen: 'Sudut Postural',
            parameter: 'Scapular Angle',
            nilai: result.headTiltDegrees.toFixed(1),
            satuan: '°',
            status: Math.abs(result.headTiltDegrees) < 15 ? 'Normal' : 'Tidak Normal',
            score: (result.score / 2).toFixed(1),
          }
        );
      }
    });

    return rows;
  };

  const tableData = generateTableData();

  const handleExport = () => {
    exportToCSV(tableData, `postural-analysis-${Date.now()}.csv`);
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">TABEL HASIL ANALISIS IMBALANCE POSTURAL</h2>
        <Button onClick={handleExport} variant="secondary">
          Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800">
              <th className="border border-gray-700 px-4 py-2">Komponen</th>
              <th className="border border-gray-700 px-4 py-2">Parameter</th>
              <th className="border border-gray-700 px-4 py-2">Nilai</th>
              <th className="border border-gray-700 px-4 py-2">Satuan</th>
              <th className="border border-gray-700 px-4 py-2">Status</th>
              <th className="border border-gray-700 px-4 py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-800">
                <td className="border border-gray-700 px-4 py-2">{row.komponen}</td>
                <td className="border border-gray-700 px-4 py-2">{row.parameter}</td>
                <td className="border border-gray-700 px-4 py-2 text-kuro-blue font-semibold">
                  {row.nilai}
                </td>
                <td className="border border-gray-700 px-4 py-2">{row.satuan}</td>
                <td
                  className={`border border-gray-700 px-4 py-2 ${
                    row.status === 'Normal' ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {row.status}
                </td>
                <td className="border border-gray-700 px-4 py-2">{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
