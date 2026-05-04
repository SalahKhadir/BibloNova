import React, { useState, useEffect } from 'react';
import { FiEye, FiEyeOff, FiSave, FiCpu } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '../../components/layout/Navbar';
import api from '../../utils/api';

const StatusBadge = ({ configured }) => (
  configured
    ? (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/30 text-emerald-400 border border-emerald-800/40">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Configured
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#660810]/20 text-[#d6c0b1] border border-[#660810]/30">
        <span className="w-1.5 h-1.5 rounded-full bg-[#d6c0b1]" />
        Not Configured
      </span>
    )
);

const AiSettings = () => {
  const [config, setConfig] = useState({
    id: null,
    apiKey: '',
    modelName: 'gemini-1.5-flash',
    systemPrompt: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    api.get('/admin/ai-config')
      .then(res => {
        const data = res.data;
        setConfig({
          id: data.id ?? null,
          apiKey: data.apiKey || '',
          modelName: data.modelName || data.model || 'gemini-1.5-flash',
          systemPrompt: data.systemPrompt || data.systemInstructions || '',
        });
        setConfigured(!!data.apiKey);
      })
      .catch(() => toast.error('Failed to load AI configuration'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {
        id: config.id,
        apiKey: config.apiKey || '',
        modelName: config.modelName || '',
        systemPrompt: config.systemPrompt || '',
      };
      console.log('Payload envoyé:', payload);
      await api.put('/admin/ai-config', payload);
      setConfigured(!!config.apiKey);
      toast.success('AI configuration saved');
    } catch {
      toast.error('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#660810] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: { background: '#270707', color: '#f1ebeb', border: '1px solid rgba(102,8,16,0.3)' }
      }} />

      <div className="pt-28 pb-16 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 rounded-xl bg-[#660810]/20 flex items-center justify-center">
                <FiCpu className="w-5 h-5 text-[#d6c0b1]" />
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Settings</h1>
            </div>
            <p className="text-brand-stone/50 text-sm ml-13 pl-0.5">Configure the Gemini AI integration</p>
          </div>
          <StatusBadge configured={configured} />
        </div>

        {/* Main Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] divide-y divide-white/5">

          {/* API Key */}
          <div className="p-6 space-y-2">
            <label className="text-xs uppercase tracking-widest text-brand-stone/40">Gemini API Key</label>
            <p className="text-xs text-brand-stone/30 mb-3">Your key is stored securely and never exposed to users.</p>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={config.apiKey}
                onChange={e => setConfig(p => ({ ...p, apiKey: e.target.value }))}
                placeholder="AIza..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 pr-12 text-white text-sm font-mono placeholder-brand-stone/20 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowKey(p => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-brand-stone/40 hover:text-brand-stone transition-colors"
              >
                {showKey ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
          </div>

          {/* Model Name */}
          <div className="p-6 space-y-2">
            <label className="text-xs uppercase tracking-widest text-brand-stone/40">Model Name</label>
            <p className="text-xs text-brand-stone/30 mb-3">Enter the exact model identifier as listed in the Google AI documentation.</p>
            <input
              type="text"
              value={config.modelName}
              onChange={e => setConfig(p => ({ ...p, modelName: e.target.value }))}
              placeholder="ex: gemini-2.0-flash"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-mono placeholder-brand-stone/20 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] transition-colors"
            />
            <p className="text-xs text-brand-stone/30 pt-1">
              Consultez la{' '}
              <a
                href="https://ai.google.dev/gemini-api/docs/models"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d6c0b1] hover:text-white underline underline-offset-2 transition-colors"
              >
                documentation Google AI
              </a>
              {' '}pour les noms de modèles à jour.
            </p>
          </div>

          {/* System Instructions */}
          <div className="p-6 space-y-2">
            <label className="text-xs uppercase tracking-widest text-brand-stone/40">System Instructions</label>
            <p className="text-xs text-brand-stone/30 mb-3">Define the AI's persona and behaviour for all user interactions.</p>
            <textarea
              rows={8}
              value={config.systemPrompt}
              onChange={e => setConfig(p => ({ ...p, systemPrompt: e.target.value }))}
              placeholder="You are a helpful library assistant for BibloNova. Help users discover books, summarize content, and answer reading-related questions..."
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-brand-stone/20 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] resize-none transition-colors leading-relaxed"
            />
            <p className="text-xs text-brand-stone/20 text-right">{config.systemPrompt.length} chars</p>
          </div>

          {/* Save */}
          <div className="p-6 flex justify-end">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 bg-[#660810] hover:bg-[#7a0a13] text-white px-8 py-3 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_rgba(102,8,16,0.4)] hover:shadow-[0_0_30px_rgba(102,8,16,0.6)] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              {saving
                ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
                : <><FiSave size={15} /> Save Configuration</>
              }
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AiSettings;
