import React, { useState, useEffect } from 'react';
import { ClipboardList, MapPin, CircleDot, Network, ListTodo, FileText, CheckCircle, Hourglass, Calendar, Target, TrendingUp, Send, Eraser } from 'lucide-react';
import { Entry } from '../types';

interface EntryFormProps {
  onSubmit: (entry: Omit<Entry, 'id'>) => Promise<void>;
}

const EntryForm: React.FC<EntryFormProps> = ({ onSubmit }) => {
  const today = new Date().toISOString().split('T')[0];

  const initialFormState = {
    province: '',
    ring: '',
    fdt: '',
    activity: '',
    boq: '',
    completed: '',
    remaining: '',
    date: today,
    plan: '',
    actual: ''
  };

  const [formData, setFormData] = useState(initialFormState);

  const activities = [
    "Poles",
    "Relocated Poles",
    "Excavation",
    "Reinstatement Concrete",
    "Reinstatement Asphalt",
    "Distribution HDPE Pipe",
    "Feeder HDPE Pipe",
    "HH Installation",
    "FDT Installation"
  ];

  // Auto-calculate remaining whenever boq or completed changes
  useEffect(() => {
    const boq = parseFloat(formData.boq.toString()) || 0;
    const completed = parseFloat(formData.completed.toString()) || 0;
    setFormData(prev => ({ ...prev, remaining: (boq - completed).toString() }));
  }, [formData.boq, formData.completed]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
        ...formData,
        boq: Number(formData.boq),
        completed: Number(formData.completed),
        remaining: Number(formData.remaining),
        plan: Number(formData.plan),
        actual: Number(formData.actual)
    });
    // Reset form but keep date
    setFormData({ ...initialFormState, date: formData.date }); 
  };

  const handleClear = () => {
    setFormData({ ...initialFormState, date: today });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl overflow-hidden mb-8">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-5">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <ClipboardList className="w-6 h-6" />
          Baghdad Data Entry Form
        </h2>
        <p className="text-blue-100 text-sm mt-1">Enter project tracking information</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Province
            </label>
            <select 
              name="province" 
              value={formData.province} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">Select Province</option>
              <option value="Dora" className="bg-slate-800">Dora</option>
              <option value="GZL" className="bg-slate-800">GZL</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <CircleDot className="w-4 h-4 text-cyan-400" />
              Ring
            </label>
            <select 
              name="ring" 
              value={formData.ring} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">Select Ring</option>
              {['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'Aerial'].map(r => (
                <option key={r} value={r} className="bg-slate-800">{r}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Network className="w-4 h-4 text-cyan-400" />
              FDT
            </label>
            <input 
              type="text" 
              name="fdt" 
              value={formData.fdt} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="Enter FDT value"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <ListTodo className="w-4 h-4 text-cyan-400" />
              Activity
            </label>
            <select 
              name="activity" 
              value={formData.activity} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">Select Activity</option>
              {activities.map((act) => (
                <option key={act} value={act} className="bg-slate-800">{act}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              BoQ
            </label>
            <input 
              type="number" 
              name="boq" 
              value={formData.boq} 
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              Completed
            </label>
            <input 
              type="number" 
              name="completed" 
              value={formData.completed} 
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Hourglass className="w-4 h-4 text-yellow-400" />
              Remaining
            </label>
            <input 
              type="number" 
              name="remaining" 
              value={formData.remaining} 
              readOnly
              className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white/70 focus:outline-none cursor-not-allowed"
            />
          </div>
        </div>

        {/* Row 4 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              Date
            </label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all [color-scheme:dark]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-400" />
              Plan
            </label>
            <input 
              type="number" 
              name="plan" 
              value={formData.plan} 
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="0"
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              Actual
            </label>
            <input 
              type="number" 
              name="actual" 
              value={formData.actual} 
              onChange={handleChange}
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="0"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.01] flex items-center justify-center gap-3 shadow-xl text-lg border border-white/10"
          >
            <Send className="w-6 h-6" />
            Submit to Google Sheets
          </button>
          <button 
            type="button" 
            onClick={handleClear}
            className="sm:w-40 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 border border-white/30 flex items-center justify-center gap-2"
          >
            <Eraser className="w-5 h-5" />
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default EntryForm;