import React, { useState } from 'react';
import { X, Key, CheckCircle, Cpu, Sparkles, AlertCircle } from 'lucide-react';

interface GroqSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userApiKey: string;
  onSaveApiKey: (key: string) => void;
  isGroqActive: boolean;
}

export const GroqSettingsModal: React.FC<GroqSettingsModalProps> = ({
  isOpen,
  onClose,
  userApiKey,
  onSaveApiKey,
  isGroqActive
}) => {
  const [keyInput, setKeyInput] = useState(userApiKey);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(keyInput.trim());
    setTestResult({ success: true, message: 'Groq API Key saved successfully!' });
  };

  const handleTestKey = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/groq/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: 'Say "Groq API Connection Successful!" in 5 words.' }],
          apiKey: keyInput.trim() || undefined
        })
      });
      const data = await res.json();
      if (res.ok && data.response) {
        setTestResult({
          success: true,
          message: `Connected! Response: "${data.response.slice(0, 80)}..."`
        });
      } else {
        setTestResult({
          success: false,
          message: data.error || 'Failed to connect. Check API key validity.'
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || 'Error testing connection'
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-fadeIn">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Groq AI Engine Setup</h3>
              <p className="text-xs text-slate-300">Configure Llama-3.3-70b via Groq API</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 flex gap-3 text-amber-900 text-sm">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-950">Fast Inference with Groq Llama-3.3</p>
              <p className="text-xs text-amber-800 mt-1">
                ASSP uses Groq API for ultra-fast, sub-second AI tutoring and academic coaching. If no API key is provided, our built-in Smart Academic Engine handles all queries seamlessly!
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Groq API Key (Optional)
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                placeholder="gsk_..."
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 font-mono text-slate-800"
              />
            </div>
            <p className="text-xs text-slate-500">
              Get your key from <a href="https://console.groq.com" target="_blank" rel="noreferrer" className="text-amber-600 underline font-medium">console.groq.com</a>
            </p>
          </div>

          {/* Test connection result */}
          {testResult && (
            <div
              className={`p-3.5 rounded-xl text-xs flex items-start gap-2.5 ${
                testResult.success
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-rose-50 text-rose-900 border border-rose-200'
              }`}
            >
              {testResult.success ? (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          {/* Status Indicator */}
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <span className="text-slate-600 font-medium">Current Status:</span>
            <span className="flex items-center gap-1.5 font-semibold">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isGroqActive || keyInput.trim() ? 'bg-emerald-500 animate-pulse' : 'bg-blue-500'
                }`}
              />
              {isGroqActive || keyInput.trim() ? 'Live Groq API Ready' : 'Smart Domain Engine (Built-In)'}
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
          <button
            onClick={handleTestKey}
            disabled={testing}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 disabled:opacity-50 transition"
          >
            {testing ? 'Testing...' : 'Test Connection'}
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition shadow-xs"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};
