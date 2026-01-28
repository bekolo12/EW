import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import EntryForm from './components/EntryForm';
import EntryTable from './components/EntryTable';
import SettingsModal from './components/SettingsModal';
import Toast from './components/Toast';
import { Entry, ToastMessage } from './types';
import { translations, Language } from './translations';

// Default URL from the requirements
const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyc71rmFn1rPFsVAHzfEgyp5E2Gvble1Ht3tJ__G5VAGiOdRVMai1Jexs4M9PJluzd8/exec';

const App: React.FC = () => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [scriptUrl, setScriptUrl] = useState<string>(DEFAULT_SCRIPT_URL);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  // Load data and language from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('entries');
    if (savedEntries) {
      try {
        setEntries(JSON.parse(savedEntries));
      } catch (e) {
        console.error("Failed to parse entries", e);
      }
    }

    const savedUrl = localStorage.getItem('googleScriptUrl');
    if (savedUrl) {
      setScriptUrl(savedUrl);
    }

    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  // Update document direction based on language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    localStorage.setItem('language', language);
  }, [language]);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('entries', JSON.stringify(entries));
  }, [entries]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ id: Date.now(), message, type });
  };

  const handleSaveSettings = (url: string) => {
    if (!url.trim()) {
      showToast(t.toastError, 'error');
      return;
    }
    setScriptUrl(url);
    localStorage.setItem('googleScriptUrl', url);
    setIsSettingsOpen(false);
    showToast(t.toastSaved, 'success');
  };

  const handleSubmit = async (data: Omit<Entry, 'id'>) => {
    const newEntry: Entry = { ...data, id: Date.now() };

    // Optimistic Update: Immediately update UI and show success
    setEntries(prev => [...prev, newEntry]);
    showToast(t.toastSuccess, 'success');

    // Fire and forget: Send to Google Sheets in background
    fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newEntry)
    }).catch(error => {
      console.error('Background submission error:', error);
    });
  };

  const handleDelete = (id: number) => {
    if (window.confirm(t.confirmDelete)) {
      setEntries(prev => prev.filter(entry => entry.id !== id));
      showToast(t.toastDeleted, 'info');
    }
  };

  const t = translations[language];

  return (
    <div className={`min-h-screen pb-12 ${language === 'ar' ? 'font-sans' : ''}`}>
      <Header 
        onOpenSettings={() => setIsSettingsOpen(true)} 
        language={language}
        setLanguage={setLanguage}
        t={t}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        <EntryForm onSubmit={handleSubmit} t={t} currentLang={language} />
        <EntryTable entries={entries} onDelete={handleDelete} t={t} currentLang={language} />
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        currentUrl={scriptUrl} 
        onSave={handleSaveSettings}
        t={t}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default App;