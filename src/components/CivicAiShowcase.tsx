import React, { useState } from 'react';
import {
  FileText,
  Cpu,
  FolderTree,
  AlertTriangle,
  Clock,
  ArrowRight,
  Info,
  CheckCircle,
  Play,
  RotateCcw,
  Sparkles,
  ShieldAlert,
  Sliders,
  Download,
  Share2,
} from 'lucide-react';

interface Scenario {
  id: string;
  label: string;
  complaint: string;
  category: string;
  severity: number; // 0-100
  urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  department: string;
  sla: string;
  escalation: string;
  reasoning: string;
}

const PRESET_SCENARIOS: Scenario[] = [
  {
    id: 'water-pipe',
    label: 'Flooding Water Main (High Danger)',
    complaint:
      'Burst primary municipal water pipeline at 5th Cross Road. Water is rapidly flooding the intersection and seeping towards the hospital electrical backup generator vault.',
    category: 'Municipal Water & Critical Infrastructure',
    severity: 92,
    urgency: 'CRITICAL',
    department: 'Water Supply Board & Disaster Response Team',
    sla: 'Within 90 Minutes',
    escalation: 'Superintendent Engineer & Ward Disaster Squad alerted automatically',
    reasoning:
      'Proximity to critical medical backup infrastructure and electrical immersion elevates hydraulic break to Tier-1 civic hazard.',
  },
  {
    id: 'pothole',
    label: 'Residential Pothole (Standard)',
    complaint:
      'Pothole forming near street corner on 4th Residential Lane after monsoon rains. Vehicles are slowing down to pass.',
    category: 'Roads & Civil Maintenance',
    severity: 28,
    urgency: 'LOW',
    department: 'Urban Road Maintenance Division',
    sla: 'Within 5 Working Days',
    escalation: 'Batch scheduled with regional asphalt repair schedule',
    reasoning:
      'Non-arterial residential lane with low average vehicular velocity and no immediate threat to life.',
  },
  {
    id: 'chemical-dumping',
    label: 'Toxic Waste Dumping (Hazardous)',
    complaint:
      'Commercial tanker observed dumping dark pungent chemical effluent into rainwater canal adjacent to neighborhood school ground.',
    category: 'Environmental Protection & Public Health',
    severity: 89,
    urgency: 'CRITICAL',
    department: 'Pollution Control Board & Municipal Vigilance',
    sla: 'Within 2 Hours',
    escalation: 'Legal summons and water testing squad dispatched immediately',
    reasoning:
      'Severe environmental toxicity and public health threat directly adjacent to educational grounds.',
  },
  {
    id: 'street-light',
    label: 'Flickering Street Lamp (Moderate)',
    complaint:
      'Two consecutive street lights are not functioning on the main market crossroad, causing reduced visibility after 8 PM.',
    category: 'Electrical & Public Lighting',
    severity: 45,
    urgency: 'MEDIUM',
    department: 'Municipal Electrical Board',
    sla: 'Within 24 Hours',
    escalation: 'Assigned to Ward Electrical Maintenance Van',
    reasoning:
      'Commercial pedestrian thoroughfare requiring fixture replacement before next nightfall.',
  },
];

export const CivicAiShowcase: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(PRESET_SCENARIOS[0]);
  const [customText, setCustomText] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [interactiveSeverity, setInteractiveSeverity] = useState<number>(selectedScenario.severity);
  const [ticketCopied, setTicketCopied] = useState(false);

  const flowSteps = [
    { title: 'Citizen Complaint', icon: FileText, desc: 'Unstructured citizen submission' },
    { title: 'AI Analysis', icon: Cpu, desc: 'Semantic danger token extraction' },
    { title: 'Category Detection', icon: FolderTree, desc: 'Identifies municipal jurisdiction' },
    { title: 'Severity Assessment', icon: AlertTriangle, desc: 'Calculates hazard score (0–100)' },
    { title: 'Priority Score', icon: ShieldAlert, desc: 'Computes Urgency × Impact matrix' },
    { title: 'Department Routing', icon: ArrowRight, desc: 'Direct dispatch to responsible ward' },
    { title: 'Action & SLA Target', icon: Clock, desc: 'Target resolution window assignment' },
  ];

  // Dynamic evaluation of custom grievances
  const evaluateCustomComplaint = (text: string, manualSeverity?: number): Scenario => {
    const lower = text.toLowerCase();
    let severity = manualSeverity !== undefined ? manualSeverity : 40;
    let category = 'General Public Works & Sanitation';
    let department = 'Municipal Operations Desk';
    let urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM';
    let sla = 'Within 48 Hours';
    let escalation = 'Logged in standard municipal maintenance queue';

    const highDangerTokens = [
      'fire', 'electric', 'voltage', 'spark', 'explosion', 'wire', 'hospital',
      'school', 'flood', 'chemical', 'toxic', 'collapse', 'death', 'casualty',
      'child', 'emergency', 'gas leak'
    ];

    const matchedTokens = highDangerTokens.filter((token) => lower.includes(token));

    if (manualSeverity === undefined) {
      if (matchedTokens.length > 0) {
        severity = Math.min(65 + matchedTokens.length * 12, 98);
      } else {
        severity = Math.max(25, Math.min(55, Math.floor(text.length / 5)));
      }
    }

    if (severity >= 80) {
      urgency = 'CRITICAL';
      sla = 'Within 60–90 Minutes';
      escalation = `Emergency Priority Flag: Immediate response team dispatched`;
    } else if (severity >= 55) {
      urgency = 'HIGH';
      sla = 'Within 4 Hours';
      escalation = `High Priority Ticket: Assigned to primary field van`;
    } else if (severity >= 35) {
      urgency = 'MEDIUM';
      sla = 'Within 24–48 Hours';
      escalation = `Standard maintenance queue`;
    } else {
      urgency = 'LOW';
      sla = 'Within 5 Working Days';
      escalation = `Scheduled with routine regional maintenance`;
    }

    if (lower.includes('water') || lower.includes('pipe') || lower.includes('drain') || lower.includes('flood')) {
      category = 'Water Supply & Underground Drainage';
      department = 'Public Works Hydraulic Department';
    } else if (lower.includes('light') || lower.includes('wire') || lower.includes('power') || lower.includes('electric')) {
      category = 'Electrical Grid & Street Illumination';
      department = 'Municipal Energy & Lighting Board';
    } else if (lower.includes('road') || lower.includes('pothole') || lower.includes('traffic') || lower.includes('bridge')) {
      category = 'Highways & Pavement Engineering';
      department = 'Urban Infrastructure Division';
    } else if (lower.includes('waste') || lower.includes('garbage') || lower.includes('chemical') || lower.includes('pollution')) {
      category = 'Environmental Protection & Sanitation';
      department = 'Public Health & Pollution Board';
    }

    return {
      id: 'custom',
      label: 'Interactive Grievance Evaluation',
      complaint: text,
      category,
      severity,
      urgency,
      department,
      sla,
      escalation,
      reasoning: `Extracted hazard tokens. Computed SLA window of ${sla} based on real-time severity rating of ${severity}/100.`,
    };
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setActiveStepIndex(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      setActiveStepIndex(step);
      if (step >= flowSteps.length - 1) {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 240);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;
    const result = evaluateCustomComplaint(customText);
    setSelectedScenario(result);
    setInteractiveSeverity(result.severity);
    handleRunSimulation();
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSeverity = parseInt(e.target.value, 10);
    setInteractiveSeverity(newSeverity);
    const updated = evaluateCustomComplaint(selectedScenario.complaint, newSeverity);
    setSelectedScenario(updated);
  };

  const handleCopyTicket = () => {
    const ticketSummary = `CIVICAI DISPATCH TICKET\n` +
      `Category: ${selectedScenario.category}\n` +
      `Severity: ${selectedScenario.severity}/100 (${selectedScenario.urgency})\n` +
      `Assigned Department: ${selectedScenario.department}\n` +
      `Mandated SLA: ${selectedScenario.sla}\n` +
      `Escalation: ${selectedScenario.escalation}\n` +
      `Grievance: "${selectedScenario.complaint}"`;
    navigator.clipboard.writeText(ticketSummary);
    setTicketCopied(true);
    setTimeout(() => setTicketCopied(false), 2500);
  };

  return (
    <section id="civicai" className="py-24 px-6 lg:px-12 relative z-10 bg-[#123B2F] text-[#FAF9F5] overflow-hidden">
      {/* Decorative ambient gradient backdrop */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C6A15B 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[450px] h-[450px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #175C46 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left reveal">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C6A15B] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
              <span>Flagship Interactive Engineering Prototype</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF9F5] font-serif">
              CIVICAI — Municipal Triage Pipeline
            </h2>
            <p className="text-sm sm:text-base text-[#FAF9F5]/80 mt-2 max-w-2xl leading-relaxed">
              An algorithmic triage engine demonstrating automated emergency risk assessment, municipal department routing, and SLA calculation in real time.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-[#FAF9F5]/10 border border-[#C6A15B]/40 text-[#C6A15B] text-xs font-mono font-semibold shadow-xs">
              Live Simulator Available Below
            </span>
          </div>
        </div>

        {/* 7-Step Interactive Pipeline Flow Bar */}
        <div className="mb-10 p-5 rounded-2xl bg-[#0D2B22] border border-[#C6A15B]/30 shadow-xl overflow-x-auto no-scrollbar reveal delay-100">
          <div className="flex items-center justify-between min-w-[720px] gap-2">
            {flowSteps.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = activeStepIndex === idx;
              const isPassed = activeStepIndex > idx;

              return (
                <div key={step.title} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl transition-all duration-300 w-full ${
                      isCurrent
                        ? 'bg-[#C6A15B] text-[#123B2F] font-bold shadow-md scale-105 ring-2 ring-[#C6A15B]/60'
                        : isPassed
                        ? 'bg-[#FAF9F5]/15 text-[#FAF9F5]'
                        : 'bg-white/5 text-[#FAF9F5]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <div className="text-left">
                      <p className="text-[11px] font-mono leading-none tracking-tight">
                        0{idx + 1}. {step.title}
                      </p>
                    </div>
                  </div>
                  {idx < flowSteps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#C6A15B]/50 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Simulator Grid: Interactive Presets + Custom Evaluation Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          {/* Left Column: Preset Scenarios & Custom Input (Col 5) */}
          <div className="lg:col-span-5 space-y-6 reveal delay-200">
            <div className="p-6 rounded-2xl bg-[#0D2B22] border border-[#C6A15B]/30 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#C6A15B] font-semibold">
                  Test Preset Scenarios:
                </span>
                <span className="text-[11px] font-mono text-[#FAF9F5]/60">
                  Select to trigger
                </span>
              </div>

              <div className="space-y-2.5">
                {PRESET_SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSelectedScenario(s);
                      setInteractiveSeverity(s.severity);
                      handleRunSimulation();
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      selectedScenario.id === s.id
                        ? 'bg-[#175C46] border-[#C6A15B] text-[#FAF9F5] shadow-xs'
                        : 'bg-white/5 border-white/10 text-[#FAF9F5]/80 hover:bg-white/10 hover:text-[#FAF9F5]'
                    }`}
                  >
                    <span className="font-medium truncate pr-2">{s.label}</span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded font-bold ${
                        s.urgency === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : s.urgency === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {s.urgency}
                    </span>
                  </button>
                ))}
              </div>

              {/* Interactive Risk Slider: Real-time recalculation */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#C6A15B] uppercase font-semibold flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Interactive Severity Slider:</span>
                  </span>
                  <span className="font-bold text-[#FAF9F5]">
                    {interactiveSeverity}/100
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={interactiveSeverity}
                  onChange={handleSliderChange}
                  className="w-full accent-[#C6A15B] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#FAF9F5]/50 mt-1">
                  <span>Low (Routine)</span>
                  <span>Medium</span>
                  <span>High</span>
                  <span>Critical (Emergency)</span>
                </div>
              </div>

              {/* Custom Input Evaluation Form */}
              <form onSubmit={handleCustomSubmit} className="mt-6 pt-5 border-t border-white/10">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#C6A15B] mb-2 font-semibold">
                  Or Test Custom Grievance Text:
                </label>
                <div className="space-y-3">
                  <textarea
                    rows={3}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="e.g. Live electrical cable snapped on road near primary school during heavy rain..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/30 border border-white/15 text-[#FAF9F5] text-xs focus:outline-none focus:border-[#C6A15B] placeholder-[#FAF9F5]/40 resize-none font-sans"
                  />
                  <button
                    type="submit"
                    disabled={isSimulating || !customText.trim()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C6A15B] hover:bg-[#DFBA73] text-[#123B2F] text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-xs active:scale-98"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run Algorithmic Triage</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column: Live Classification Output Card (Col 7) */}
          <div className="lg:col-span-7 reveal delay-300">
            <div className="p-7 sm:p-8 rounded-2xl bg-[#0D2B22] border-2 border-[#C6A15B]/40 shadow-2xl relative">
              {/* Header Status & Severity Gauge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C6A15B] font-semibold">
                    Live Dispatch Evaluation
                  </span>
                  <h3 className="text-xl font-bold text-[#FAF9F5] font-serif mt-0.5">
                    {selectedScenario.category}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-[#FAF9F5]/60 uppercase">
                      Severity Index
                    </p>
                    <p className="text-2xl font-bold font-mono text-[#C6A15B]">
                      {selectedScenario.severity}/100
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider ${
                      selectedScenario.urgency === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse'
                        : selectedScenario.urgency === 'HIGH'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    }`}
                  >
                    {selectedScenario.urgency}
                  </span>
                </div>
              </div>

              {/* Parsed Complaint Text */}
              <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/10">
                <span className="text-[10px] font-mono uppercase text-[#C6A15B] block mb-1 font-semibold">
                  Ingested Grievance Statement:
                </span>
                <p className="text-xs sm:text-sm text-[#FAF9F5] italic leading-relaxed">
                  "{selectedScenario.complaint}"
                </p>
              </div>

              {/* Triage Output Parameters */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[#C6A15B] text-[10px] uppercase block mb-1 font-semibold">
                    Assigned Municipal Department:
                  </span>
                  <p className="text-[#FAF9F5] font-semibold text-sm">
                    {selectedScenario.department}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[#C6A15B] text-[10px] uppercase block mb-1 font-semibold">
                    Target Resolution Window (SLA):
                  </span>
                  <p className="text-[#FAF9F5] font-bold text-sm text-[#C6A15B]">
                    {selectedScenario.sla}
                  </p>
                </div>
              </div>

              {/* Escalation Route */}
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono">
                <span className="text-[#C6A15B] text-[10px] uppercase block mb-1 font-semibold">
                  Automated Escalation Vector:
                </span>
                <p className="text-[#FAF9F5]">
                  {selectedScenario.escalation}
                </p>
              </div>

              {/* Algorithmic Reasoning */}
              <div className="mt-4 pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-[#FAF9F5]/70">
                <Info className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="text-[#FAF9F5]">Pipeline Heuristics: </strong>
                  {selectedScenario.reasoning}
                </p>
              </div>

              {/* Export / Copy Dispatch Ticket Button */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#FAF9F5]/60">
                  Format: Municipal Dispatch Slip #CIVIC-{selectedScenario.severity}
                </span>
                <button
                  onClick={handleCopyTicket}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#C6A15B] hover:text-[#123B2F] text-xs font-mono transition-colors cursor-pointer"
                >
                  {ticketCopied ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Ticket Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Copy Dispatch Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
