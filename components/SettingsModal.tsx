import React, { useState, useEffect } from 'react';
import { Settings, Save, X, ExternalLink, Copy, AlertTriangle } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUrl: string;
  onSave: (url: string) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentUrl, onSave }) => {
  const [url, setUrl] = useState(currentUrl);

  useEffect(() => {
    setUrl(currentUrl);
  }, [currentUrl, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl animate-scale-up">
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 rounded-t-2xl flex justify-between items-center">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Google Sheets Setup
          </h3>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4 text-white/90">
          <div className="p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-start gap-3 text-yellow-200">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-sm">Follow these steps to connect your form to Google Sheets.</p>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-semibold text-cyan-400 mb-1">Step 1: Prepare Sheet</p>
              <p className="text-sm text-white/70">Create a Google Sheet with a tab named <code className="bg-white/10 px-1.5 py-0.5 rounded text-white">Sheet1</code>.</p>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-semibold text-cyan-400 mb-1">Step 2: Apps Script</p>
              <p className="text-sm text-white/70 mb-2">Go to <strong>Extensions &rarr; Apps Script</strong> and paste this code:</p>
              <div className="relative group">
                <pre className="bg-black/50 p-3 rounded text-xs overflow-x-auto text-green-400 font-mono">
{`function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  var data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    data.province, data.ring, data.fdt, 
    data.activity, data.boq, data.completed, 
    data.remaining, data.date, data.plan, data.actual
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
    .setMimeType(ContentService.MimeType.JSON);
}`}
                </pre>
              </div>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-semibold text-cyan-400 mb-1">Step 3: Deploy</p>
              <p className="text-sm text-white/70">
                1. Click <strong>Deploy &rarr; New deployment</strong><br/>
                2. Select type: <strong>Web app</strong><br/>
                3. Execute as: <strong>Me</strong><br/>
                4. Who has access: <strong>Anyone</strong><br/>
                5. Click <strong>Deploy</strong> and copy the URL.
              </p>
            </div>
            
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
              <p className="font-semibold text-cyan-400 mb-2">Step 4: Connect</p>
              <label htmlFor="scriptUrl" className="block text-xs text-white/60 mb-1">Web App URL</label>
              <input 
                type="text" 
                id="scriptUrl" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/..."
                className="w-full bg-black/20 border border-white/30 rounded-lg px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-cyan-400 font-mono text-sm"
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-white/10 mt-6">
            <button 
              onClick={() => onSave(url)} 
              className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-500/25"
            >
              <Save className="w-5 h-5" />
              Save & Connect
            </button>
            <button 
              onClick={onClose} 
              className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-lg transition-all border border-white/30"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;