import { ChevronsUpDown } from 'lucide-react';
import type { TeamRow } from '../data/mockData';

interface PerformanceTableProps {
  teams: TeamRow[];
  onSelect?: (id: string) => void;
}

function fmt(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n}`;
}

function pct(actual: number, goal: number) {
  return Math.round((actual / goal) * 100);
}

function StatusBadge({ status }: { status: TeamRow['status'] }) {
  const cfg = {
    'on-track': 'bg-green-100 text-green-800',
    'behind': 'bg-red-100 text-red-700',
    'near-miss': 'bg-amber-100 text-amber-800',
  }[status];
  const label = { 'on-track': 'On Track', behind: 'Behind', 'near-miss': 'Near Miss' }[status];
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg}`}>{label}</span>;
}

function PctCell({ actual, goal }: { actual: number; goal: number }) {
  const p = pct(actual, goal);
  const color = p >= 95 ? 'text-green-700' : p >= 80 ? 'text-amber-600' : 'text-red-600';
  return <span className={`text-sm font-semibold ${color}`}>{p}%</span>;
}

export default function PerformanceTable({ teams, onSelect }: PerformanceTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <h3 className="text-sm font-semibold text-gray-700">Team Performance</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center gap-1">Team <ChevronsUpDown size={12} /></span>
              </th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center justify-end gap-1">Advisors <ChevronsUpDown size={12} /></span>
              </th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <span className="flex items-center justify-end gap-1">Revenue YTD <ChevronsUpDown size={12} /></span>
              </th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Rev %</th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">New HH</th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">AUM</th>
              <th className="text-right px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">FYC</th>
              <th className="text-center px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team, i) => (
              <tr
                key={team.id}
                className={`border-b border-gray-50 hover:bg-blue-50 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                onClick={() => onSelect?.(team.id)}
              >
                <td className="px-4 py-3 font-medium text-blue-700 hover:underline">{team.name}</td>
                <td className="px-4 py-3 text-right text-gray-600">{team.advisorCount}</td>
                <td className="px-4 py-3 text-right font-semibold text-gray-900">{fmt(team.revenueActual)}</td>
                <td className="px-4 py-3 text-right"><PctCell actual={team.revenueActual} goal={team.revenueGoal} /></td>
                <td className="px-4 py-3 text-right">
                  <span className="text-gray-900">{team.newHHActual}</span>
                  <span className="text-gray-400 text-xs ml-1">/ {team.newHHGoal}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-gray-900">${team.aumActual}M</span>
                  <span className="text-gray-400 text-xs ml-1">/ ${team.aumGoal}M</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="text-gray-900">${(team.fycActual / 1000).toFixed(0)}K</span>
                  <span className="text-gray-400 text-xs ml-1">/ ${(team.fycGoal / 1000).toFixed(0)}K</span>
                </td>
                <td className="px-4 py-3 text-center"><StatusBadge status={team.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { StatusBadge };
