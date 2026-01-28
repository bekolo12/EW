import React, { useState, useEffect } from 'react';
import { ClipboardList, MapPin, CircleDot, Network, ListTodo, FileText, CheckCircle, Hourglass, Calendar, Send, Eraser } from 'lucide-react';
import { Entry } from '../types';
import { Language } from '../translations';

interface EntryFormProps {
  onSubmit: (entry: Omit<Entry, 'id'>) => Promise<void>;
  t: any;
  currentLang: Language;
}

const EntryForm: React.FC<EntryFormProps> = ({ onSubmit, t, currentLang }) => {
  const today = new Date().toISOString().split('T')[0];

  const initialFormState = {
    province: '',
    ring: '',
    fdt: '',
    activity: '',
    plan: '',
    actual: '',
    remaining: '',
    date: today
  };

  const [formData, setFormData] = useState(initialFormState);

  // The keys allow us to map consistent IDs if needed, but for the sheet we want the localized string
  const activityKeys = [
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

  // Auto-calculate remaining whenever plan or actual changes
  useEffect(() => {
    const plan = parseFloat(formData.plan.toString()) || 0;
    const actual = parseFloat(formData.actual.toString()) || 0;
    setFormData(prev => ({ ...prev, remaining: (plan - actual).toString() }));
  }, [formData.plan, formData.actual]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
        ...formData,
        plan: Number(formData.plan),
        actual: Number(formData.actual),
        remaining: Number(formData.remaining)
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
          {t.headerTitle}
        </h2>
        <p className="text-blue-100 text-sm mt-1">{t.headerSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              {t.province}
            </label>
            <select 
              name="province" 
              value={formData.province} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">{t.selectProvince}</option>
              <option value="Dora" className="bg-slate-800">Dora</option>
              <option value="GZL" className="bg-slate-800">GZL</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <CircleDot className="w-4 h-4 text-cyan-400" />
              {t.ring}
            </label>
            <select 
              name="ring" 
              value={formData.ring} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">{t.selectRing}</option>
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
              {t.fdt}
            </label>
            <input 
              type="text" 
              name="fdt" 
              value={formData.fdt} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder={t.enterFdt}
            />
          </div>
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <ListTodo className="w-4 h-4 text-cyan-400" />
              {t.activity}
            </label>
            <select 
              name="activity" 
              value={formData.activity} 
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
            >
              <option value="" disabled className="bg-slate-800">{t.selectActivity}</option>
              {activityKeys.map((key) => {
                const translatedValue = t.activities[key as keyof typeof t.activities] || key;
                return (
                  <option key={key} value={key} className="bg-slate-800">
                    {translatedValue}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              {t.plan}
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
              <CheckCircle className="w-4 h-4 text-green-400" />
              {t.actual}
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
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Hourglass className="w-4 h-4 text-yellow-400" />
              {t.remaining}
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
        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-2">
            <label className="text-white/90 text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              {t.date}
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
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.01] flex items-center justify-center gap-3 shadow-xl text-lg border border-white/10"
          >
            <Send className="w-6 h-6 rtl:rotate-180" />
            {t.submit}
          </button>
          <button 
            type="button" 
            onClick={handleClear}
            className="sm:w-40 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 border border-white/30 flex items-center justify-center gap-2"
          >
            <Eraser className="w-5 h-5" />
            {t.clear}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EntryForm;