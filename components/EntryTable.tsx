import React from 'react';
import { Table, Trash2, Inbox } from 'lucide-react';
import { Entry } from '../types';

interface EntryTableProps {
  entries: Entry[];
  onDelete: (id: number) => void;
}

const EntryTable: React.FC<EntryTableProps> = ({ entries, onDelete }) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
      <div className="bg-gradient-to-r from-slate-700 to-slate-600 px-6 py-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Table className="w-5 h-5" />
          Submitted Entries
        </h3>
        <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-sm px-3 py-1 rounded-full">
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-black/20">
            <tr className="text-left text-white/70 text-sm">
              <th className="px-4 py-3 font-medium">Province</th>
              <th className="px-4 py-3 font-medium">Ring</th>
              <th className="px-4 py-3 font-medium">FDT</th>
              <th className="px-4 py-3 font-medium">Activity</th>
              <th className="px-4 py-3 font-medium">BoQ</th>
              <th className="px-4 py-3 font-medium">Completed</th>
              <th className="px-4 py-3 font-medium">Remaining</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Plan</th>
              <th className="px-4 py-3 font-medium">Actual</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-white/90 divide-y divide-white/5">
            {entries.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center text-white/40">
                  <div className="flex flex-col items-center gap-3">
                    <Inbox className="w-12 h-12 opacity-50" />
                    <p className="text-lg">No entries yet</p>
                    <p className="text-sm">Fill out the form above to add project data.</p>
                  </div>
                </td>
              </tr>
            ) : (
              entries.map((entry) => (
                <tr key={entry.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 font-medium">{entry.province}</td>
                  <td className="px-4 py-3">{entry.ring}</td>
                  <td className="px-4 py-3">{entry.fdt}</td>
                  <td className="px-4 py-3">{entry.activity}</td>
                  <td className="px-4 py-3">{entry.boq}</td>
                  <td className="px-4 py-3 text-green-400">{entry.completed}</td>
                  <td className="px-4 py-3 text-yellow-400">{entry.remaining}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-white/70">{entry.date}</td>
                  <td className="px-4 py-3 text-blue-400">{entry.plan}</td>
                  <td className="px-4 py-3 text-purple-400">{entry.actual}</td>
                  <td className="px-4 py-3 text-right">
                    <button 
                      onClick={() => onDelete(entry.id)} 
                      className="text-white/40 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-white/5"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EntryTable;