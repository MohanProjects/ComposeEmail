import React, { useState } from 'react';
import { CloudUpload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [activeStep, setActiveStep] = useState(0);
  // ── Lifted state so emails persist when switching steps ──
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('nivohra_contacts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [fileName, setFileName] = useState(() => localStorage.getItem('nivohra_filename') || '');
  const [contactError, setContactError] = useState('');

  React.useEffect(() => {
    localStorage.setItem('nivohra_contacts', JSON.stringify(contacts));
  }, [contacts]);

  React.useEffect(() => {
    localStorage.setItem('nivohra_filename', fileName);
  }, [fileName]);

  const steps = [
    { id: 0, title: 'Add Contacts' },
    { id: 1, title: 'Create a campaign' },
    { id: 2, title: 'Automate user journey' },
    { id: 3, title: 'Invite your team' }
  ];

  return (
    <div className="bg-white rounded-md shadow-sm border border-gray-100 p-10 min-h-[calc(100vh-3rem)]">

      {/* Welcome Banner */}
      <div className="flex items-center gap-5 mb-10">
        <div className="w-[60px] h-[60px] bg-[#fff5db] rounded-full flex items-center justify-center shrink-0 border border-orange-100">
          <svg className="w-8 h-8 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
        </div>
        <div>
          <h1 className="text-[28px] font-bold text-gray-800 tracking-tight leading-tight">Hey Mohan Munigadapa, good to have you on board!</h1>
          <p className="text-gray-600 mt-1 text-[15px]">Complete the checklist below to get the most from Campaigns.</p>
        </div>
      </div>

      {/* Main Checklist Container */}
      <div className="border border-gray-200 rounded-lg flex flex-col md:flex-row overflow-hidden min-h-[500px]">

        {/* Left Panel: Checklist */}
        <div className="w-full md:w-[320px] border-r border-gray-200 flex flex-col bg-white">
          <div className="p-6 pb-2">
            <h2 className="font-bold text-gray-800 text-[16px] mb-1.5">Get started with Campaigns</h2>
            <p className="text-[13px] text-gray-500 mb-4">0 out of 4 Completed</p>
            <div className="flex gap-1 mb-4">
              {[0,1,2,3].map(i => (
                <div key={i} className="h-1 bg-gray-200 rounded-full flex-1"></div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            {steps.map((step, index) => {
              const isActive = activeStep === index;
              return (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className={`flex items-center gap-4 py-3.5 px-6 cursor-pointer transition-colors ${
                    isActive ? 'bg-[#fff5f0]' : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    isActive
                      ? 'border border-[#ff7043] bg-[#ffab91]'
                      : 'border border-gray-300 border-dashed bg-white'
                  }`}></div>
                  <span className={`text-[14px] ${isActive ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
                    {step.title}
                    {index === 0 && contacts.length > 0 && (
                      <span className="ml-2 bg-[#ff7043] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {contacts.length}
                      </span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Dynamic Content */}
        <div className="flex-1 p-8 bg-white">
          {activeStep === 0 && (
            <AddContactsPanel
              contacts={contacts}
              setContacts={setContacts}
              fileName={fileName}
              setFileName={setFileName}
              error={contactError}
              setError={setContactError}
            />
          )}
          {activeStep === 1 && <CreateCampaignPanel />}
          {activeStep === 2 && <div className="p-4 text-gray-500">Automation Content — coming soon</div>}
          {activeStep === 3 && <div className="p-4 text-gray-500">Invite Team Content — coming soon</div>}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   ADD CONTACTS PANEL
───────────────────────────────────── */
function AddContactsPanel({ contacts, setContacts, fileName, setFileName, error, setError }) {
  const [dragging, setDragging] = React.useState(false);
  const fileInputRef = React.useRef();

  const parseCSVText = (text) => {
    const lines = text.split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, '').toLowerCase());
    return lines.slice(1).map(line => {
      const cols = line.match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g) || line.split(',');
      const obj = {};
      headers.forEach((h, i) => { obj[h] = (cols[i] || '').replace(/^"|"$/g, '').trim(); });
      return obj;
    }).filter(r => Object.values(r).some(v => v));
  };

  const parseExcel = async (buffer) => {
    // Use SheetJS loaded via script tag
    if (!window.XLSX) throw new Error('XLSX library not loaded yet. Please try again in a moment.');
    const wb = window.XLSX.read(buffer, { type: 'array' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const data = window.XLSX.utils.sheet_to_json(ws, { defval: '' });
    return data.map(row => {
      const lower = {};
      Object.keys(row).forEach(k => { lower[k.toLowerCase().trim()] = String(row[k]).trim(); });
      return lower;
    });
  };

  const expandContacts = (list) => {
    const result = [];
    list.forEach(item => {
      const emailKey = Object.keys(item).find(k => k.includes('email') || k.includes('mail') || k.includes('e-mail')) || 'email';
      const emailVal = String(item[emailKey] || '');
      const parts = emailVal.split(/[,;\s]+/).map(p => p.trim()).filter(Boolean);
      if (parts.length > 1) {
        parts.forEach(p => {
          result.push({
            ...item,
            [emailKey]: p
          });
        });
      } else {
        result.push(item);
      }
    });
    return result;
  };

  const processFile = async (file) => {
    setError('');
    setContacts([]);
    setFileName(file.name);
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['csv', 'xls', 'xlsx'].includes(ext)) {
      setError('Unsupported file type. Please upload CSV, XLS, or XLSX.');
      return;
    }
    try {
      if (ext === 'csv') {
        const text = await file.text();
        const parsed = parseCSVText(text);
        if (!parsed.length) { setError('No data found in file.'); return; }
        setContacts(expandContacts(parsed));
      } else {
        const buffer = await file.arrayBuffer();
        const parsed = await parseExcel(buffer);
        if (!parsed.length) { setError('No data found in file.'); return; }
        setContacts(expandContacts(parsed));
      }
    } catch (e) {
      setError('Failed to parse file: ' + e.message);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) processFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  // Determine email column
  const emailKey = contacts.length > 0
    ? Object.keys(contacts[0]).find(k => k.includes('email') || k.includes('mail') || k.includes('e-mail')) || Object.keys(contacts[0])[0]
    : '';

  const emails = contacts.map(c => c[emailKey]).filter(Boolean);
  const displayHeaders = contacts.length > 0 ? Object.keys(contacts[0]).slice(0, 5) : [];

  // Remove a single contact by its email value
  const removeEmail = (emailToRemove) => {
    setContacts(prev => prev.filter(c => c[emailKey] !== emailToRemove));
  };

  return (
    <div>
      {/* Load SheetJS from CDN for Excel support */}
      <script src="https://cdn.sheetjs.com/xlsx-0.20.1/package/dist/xlsx.full.min.js" />

      <h3 className="text-[16px] font-bold text-gray-800 mb-1">Add Contacts</h3>
      <p className="text-gray-600 text-[13px] mb-5">Upload a CSV or Excel file — we'll extract all email addresses automatically.</p>

      {/* Drop Zone */}
      {!contacts.length && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
          className={`border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition flex flex-col items-center justify-center gap-4 ${
            dragging ? 'border-[#ff7043] bg-[#fff5f0]' : 'border-[#ffab91] bg-[#fffaf8] hover:bg-[#fff5f0]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xls,.xlsx"
            className="hidden"
            onChange={handleFileChange}
          />
          <CloudUpload className={`w-12 h-12 ${dragging ? 'text-[#ff7043]' : 'text-[#ffab91]'} transition`} strokeWidth={1.5} />
          <div>
            <h4 className="text-[#ff7043] font-semibold text-[16px] mb-1">
              {dragging ? 'Drop to import!' : 'Drag & drop your file here'}
            </h4>
            <p className="text-[13px] text-gray-500">or click to browse from your computer</p>
            <p className="text-[12px] text-gray-400 mt-1">Supports CSV, XLS, XLSX · Max 25MB</p>
          </div>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}
            className="border border-[#ff7043] text-[#ff7043] text-[13px] font-medium px-6 py-1.5 rounded hover:bg-[#fff5f0] transition"
          >
            Choose File
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-600 text-[13px] rounded-md px-4 py-3 flex items-center gap-2">
          <span>⚠️</span> {error}
          <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600">✕</button>
        </div>
      )}

      {/* Parsed Results */}
      {contacts.length > 0 && (
        <div className="mt-0">
          {/* Stats bar */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="text-[14px] font-semibold text-gray-800">{contacts.length} contacts imported from <span className="text-[#ff7043]">{fileName}</span></p>
                <p className="text-[12px] text-gray-500">{emails.length} valid email addresses found</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setContacts([]); setFileName(''); fileInputRef.current && (fileInputRef.current.value = ''); }}
                className="text-[13px] text-gray-500 border border-gray-200 px-3 py-1.5 rounded hover:bg-gray-50 transition"
              >
                ✕ Clear
              </button>
              <button
                onClick={() => fileInputRef.current.click()}
                className="text-[13px] text-[#ff7043] border border-[#ff7043] px-3 py-1.5 rounded hover:bg-[#fff5f0] transition"
              >
                Replace File
              </button>
              <button className="text-[13px] bg-[#ff7043] text-white px-4 py-1.5 rounded hover:bg-[#e8622a] transition font-medium">
                Save Contacts →
              </button>
            </div>
          </div>

          {/* Email chips — with ✕ remove per chip */}
          <div className="bg-[#fffaf8] border border-[#ffe0d0] rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[12px] font-semibold text-gray-600 uppercase tracking-wide">📧 Email Addresses ({emails.length})</p>
            </div>
            <div className="flex flex-wrap gap-2 max-h-[140px] overflow-y-auto">
              {emails.map((email, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 bg-white border border-orange-200 text-[12px] text-gray-700 pl-2.5 pr-1 py-0.5 rounded-full"
                >
                  {email}
                  <button
                    onClick={() => removeEmail(email)}
                    title={`Remove ${email}`}
                    className="w-4 h-4 rounded-full bg-orange-100 hover:bg-red-100 text-orange-400 hover:text-red-500 flex items-center justify-center transition flex-shrink-0"
                  >
                    <svg width="8" height="8" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M6.414 5l2.293-2.293a1 1 0 00-1.414-1.414L5 3.586 2.707 1.293A1 1 0 001.293 2.707L3.586 5 1.293 7.293a1 1 0 001.414 1.414L5 6.414l2.293 2.293a1 1 0 001.414-1.414L6.414 5z"/>
                    </svg>
                  </button>
                </span>
              ))}
              {emails.length === 0 && (
                <span className="text-[12px] text-gray-400 italic">All emails removed</span>
              )}
            </div>
          </div>

          {/* Data table */}
          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 text-[12px] font-semibold text-gray-500 uppercase tracking-wide">
              Preview — first {Math.min(10, contacts.length)} rows
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="px-4 py-2 text-left text-gray-500 font-medium w-8">#</th>
                    {displayHeaders.map(h => (
                      <th key={h} className="px-4 py-2 text-left text-gray-500 font-medium capitalize">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {contacts.slice(0, 10).map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition">
                      <td className="px-4 py-2 text-gray-400">{i + 1}</td>
                      {displayHeaders.map(h => (
                        <td key={h} className="px-4 py-2 text-gray-700 max-w-[180px] truncate">
                          {h.includes('email') || h.includes('mail') ? (
                            <span className="text-[#ff7043]">{row[h]}</span>
                          ) : row[h]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {contacts.length > 10 && (
              <div className="px-4 py-2 bg-gray-50 text-[12px] text-gray-400 border-t border-gray-100">
                Showing 10 of {contacts.length} rows
              </div>
            )}
          </div>

          <input ref={fileInputRef} type="file" accept=".csv,.xls,.xlsx" className="hidden" onChange={handleFileChange} />
        </div>
      )}
    </div>
  );

}

/* ─────────────────────────────────────
   CREATE CAMPAIGN PANEL
───────────────────────────────────── */
function CreateCampaignPanel() {
  const navigate = useNavigate();
  return (
    <div>
      <h3 className="text-[15px] font-bold text-gray-800 mb-1">Create a campaign</h3>
      <p className="text-gray-500 text-[13px] mb-6">
        Create and send impressive email and SMS campaigns to boost audience engagement.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* ── Email Card ── */}
        <div className="border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow cursor-pointer">
          {/* Green illustration area */}
          <div className="bg-[#d4f1e8] h-[170px] flex items-center justify-center">
            <div className="w-[110px] h-[140px] bg-white rounded-lg shadow-lg flex flex-col overflow-hidden border border-gray-100">
              {/* Yellow banner */}
              <div className="h-[52px] bg-[#f5c842] flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="4" y1="22" x2="4" y2="15" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              {/* Blue image placeholder */}
              <div className="flex-1 bg-[#e8f4fb] flex items-center justify-center">
                <div className="w-[50px] h-[40px] bg-[#b8d9f0] rounded-sm flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="#5b9ec9" strokeWidth="2"/>
                    <path d="M3 9l4.5 3L12 9l4.5 3L21 9" stroke="#5b9ec9" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              {/* Dot indicators */}
              <div className="h-8 flex items-center justify-center gap-1.5 bg-white">
                <div className="w-2 h-2 rounded-full bg-red-300"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-300"></div>
                <div className="w-2 h-2 rounded-full bg-blue-300"></div>
              </div>
            </div>
          </div>

          {/* Card body */}
          <div className="p-5 flex flex-col items-center gap-3 bg-white flex-1">
            <h4 className="font-bold text-gray-800 text-[15px]">Email</h4>
            <p className="text-[13px] text-gray-500 text-center leading-relaxed">
              Draft personalized campaigns with merge tags and create innovative
              designs using our drag-and-drop template editor.
            </p>
            <button className="text-[13px] text-[#ff7043] flex items-center gap-1 hover:underline">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              Learn more
            </button>
            <button
              onClick={() => navigate('/create-email-campaign')}
              className="border border-[#ff7043] text-[#ff7043] text-[13px] font-medium px-8 py-1.5 rounded hover:bg-[#fff5f0] transition"
            >
              Create
            </button>
          </div>
        </div>

        {/* ── SMS Card ── */}
        <div className="border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow cursor-pointer">
          {/* Purple illustration area */}
          <div className="bg-[#c5c8e8] h-[170px] flex items-center justify-center">
            <div className="w-[70px] h-[130px] bg-white rounded-[14px] border-2 border-[#e07070] flex flex-col overflow-hidden shadow-lg">
              <div className="h-3 bg-white flex items-center justify-center">
                <div className="w-6 h-1 bg-gray-300 rounded-full"></div>
              </div>
              <div className="flex-1 bg-gray-50 p-1.5 flex flex-col gap-1.5">
                <div className="h-2 bg-gray-200 rounded-full w-full"></div>
                <div className="h-2 bg-gray-200 rounded-full w-4/5"></div>
                <div className="h-2 bg-gray-200 rounded-full w-full"></div>
                <div className="h-2 bg-gray-200 rounded-full w-3/4"></div>
                <div className="h-2 bg-gray-200 rounded-full w-full"></div>
              </div>
              <div className="h-5 bg-white flex items-center justify-center">
                <div className="w-4 h-4 rounded-full border border-gray-300"></div>
              </div>
            </div>
          </div>

          {/* Card body */}
          <div className="p-5 flex flex-col items-center gap-3 bg-white flex-1">
            <h4 className="font-bold text-gray-800 text-[15px]">SMS</h4>
            <p className="text-[13px] text-gray-500 text-center leading-relaxed">
              Boost audience interaction and scale your business through
              personalized SMS campaigns.
            </p>
            <button className="text-[13px] text-[#ff7043] flex items-center gap-1 hover:underline">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              Learn more
            </button>
            <button className="border border-[#ff7043] text-[#ff7043] text-[13px] font-medium px-8 py-1.5 rounded hover:bg-[#fff5f0] transition">
              Create
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
