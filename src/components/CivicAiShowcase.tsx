import React, { useState } from 'react';
import {
  FileText,
  Cpu,
  FolderTree,
  AlertTriangle,
  Flame,
  Send,
  Clock,
  ArrowRight,
  Info,
  CheckCircle,
  Play,
  RotateCcw,
  Sparkles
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
      'Proximity to medical infrastructure and active electrical hazard elevates baseline hydraulic failure to Tier-1 civic emergency.',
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
    escalation: 'Batch scheduled with regional asphalt repair round',
    reasoning:
      'Non-arterial residential road with low average vehicular velocity and no immediate threat to life.',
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
      'Severe public health risk and bio-hazard violation adjacent to school children.',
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
    escalation: 'Assigned to Ward Electrical Field Van #4',
    reasoning:
      'Commercial crossroad pedestrian safety concern requiring fixture replacement before next nightfall.',
  },
];

export const CivicAiShowcase: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(PRESET_SCENARIOS[0]);
  const [customText, setCustomText] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const flowSteps = [
    { title: 'Citizen Complaint', icon: FileText, desc: 'Unstructured text/voice input from citizen' },
    { title: 'AI Analysis', icon: Cpu, desc: 'Semantic entity extraction & danger keywords' },
    { title: 'Category Detection', icon: FolderTree, desc: 'Identifies 1 of 14 municipal jurisdictions' },
    { title: 'Severity Assessment', icon: AlertTriangle, desc: 'Calculates safety & hazard coefficients' },
    { title: 'Priority Score', icon: Flame, desc: 'Composite index (0-100) determining queue rank' },
    { title: 'Department Routing', icon: Send, desc: 'Direct webhook dispatch to field engineer' },
    { title: 'Action / Escalation', icon: Clock, desc: 'Enforces automated SLA timers & alerts' },
  ];

  const handleSimulate = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setIsSimulating(true);
    setActiveStepIndex(0);

    // Sequence through the 7 steps
    const timer = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= flowSteps.length - 1) {
          clearInterval(timer);
          setIsSimulating(false);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim()) return;

    // Simulate classification based on text content
    const lower = customText.toLowerCase();
    let severity = 50;
    let urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' = 'MEDIUM';
    let category = 'General Public Works';
    let department = 'Civic Operations Center';
    let sla = 'Within 48 Hours';

    if (lower.includes('burst') || lower.includes('flood') || lower.includes('water')) {
      category = 'Municipal Water Infrastructure';
      department = 'Water Works & Drainage Cell';
      severity = lower.includes('hospital') || lower.includes('danger') ? 91 : 72;
      urgency = severity > 80 ? 'CRITICAL' : 'HIGH';
      sla = 'Within 2 Hours';
    } else if (lower.includes('chemical') || lower.includes('waste') || lower.includes('toxic') || lower.includes('fire')) {
      category = 'Hazardous Materials & Public Health';
      department = 'Pollution Control & Fire Safety';
      severity = 94;
      urgency = 'CRITICAL';
      sla = 'Immediate (60 min)';
    } else if (lower.includes('road') || lower.includes('pothole') || lower.includes('traffic')) {
      category = 'Civil Roads & Transport';
      department = 'Highways & Pavement Engineering';
      severity = 35;
      urgency = 'LOW';
      sla = 'Within 4 Days';
    }

    const customScenario: Scenario = {
      id: 'custom',
      label: 'Custom User Grievance',
      complaint: customText,
      category,
      severity,
      urgency,
      department,
      sla,
      escalation: 'Dynamic routing initiated according to inferred risk index',
      reasoning: `Extracted tokens: "${customText.slice(0, 45)}...". Calculated risk priority based on environmental and structural keywords.`,
    };

    handleSimulate(customScenario);
  };

  return (
    <section className="py-20 px-6 relative z-10 border-t border-b border-white/[0.06] bg-[#0A0C13]">
      <div className="max-w-7xl mx-auto">
        {/* Flagship Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-indigo-400 uppercase mb-3">
            <span className="w-6 h-[1px] bg-indigo-500/60" />
            <span>FLAGSHIP PROJECT · PROTOTYPE ARCHITECTURE</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between w-full gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
                CIVICAI
              </h2>
              <p className="text-base sm:text-lg text-slate-300 mt-2 max-w-3xl">
                AI-Powered Intelligent Government Grievance Prioritization & Resource Allocation System
              </p>
            </div>
            
            {/* Transparent Honesty Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono shrink-0">
              <Info className="w-3.5 h-3.5" />
              <span>Architectural Prototype (Conceptual Demo)</span>
            </div>
          </div>
        </div>

        {/* 7-Step Interactive Flow Visualizer */}
        <div className="mb-12">
          <div className="text-xs uppercase tracking-widest text-slate-400 font-mono mb-4 flex items-center justify-between">
            <span>The Grievance Intelligence Pipeline:</span>
            <span className="text-indigo-400">Step {activeStepIndex + 1} of 7</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {flowSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStepIndex;
              const isPast = idx < activeStepIndex;

              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3.5 rounded-xl text-left transition-all duration-200 border relative ${
                    isActive
                      ? 'bg-indigo-600/15 border-indigo-500 text-white shadow-lg shadow-indigo-500/10'
                      : isPast
                      ? 'bg-white/[0.04] border-white/[0.12] text-slate-300 hover:border-white/20'
                      : 'bg-white/[0.015] border-white/[0.05] text-slate-500 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-indigo-500 text-white'
                          : isPast
                          ? 'bg-white/10 text-slate-300'
                          : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  </div>
                  <h4 className="text-xs font-semibold leading-tight line-clamp-1 text-white">
                    {step.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-tight">
                    {step.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Simulator Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Input & Scenarios (Col 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/[0.08]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
                  Test Case Scenarios
                </span>
                <span className="text-[11px] text-slate-500 font-mono">Select to simulate</span>
              </div>

              <div className="space-y-2.5">
                {PRESET_SCENARIOS.map((sc) => {
                  const isSelected = selectedScenario.id === sc.id;
                  return (
                    <button
                      key={sc.id}
                      onClick={() => handleSimulate(sc)}
                      className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                        isSelected
                          ? 'bg-white/[0.08] border-indigo-500/60 text-white'
                          : 'bg-white/[0.02] border-white/[0.06] text-slate-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-medium">
                        <span>{sc.label}</span>
                        <span
                          className={`font-mono text-[10px] ${
                            sc.urgency === 'CRITICAL'
                              ? 'text-rose-400'
                              : sc.urgency === 'HIGH'
                              ? 'text-amber-400'
                              : 'text-emerald-400'
                          }`}
                        >
                          {sc.urgency}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-1 line-clamp-1">
                        {sc.complaint}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Custom Input */}
              <form onSubmit={handleCustomSubmit} className="mt-5 pt-4 border-t border-white/[0.08]">
                <label className="block text-[11px] font-mono text-slate-400 mb-1.5 uppercase">
                  Or Test Custom Complaint:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="e.g. Broken transformer sparking on school road"
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-black/40 border border-white/[0.1] text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shrink-0"
                  >
                    <span>Run</span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Live Triage Classification Output (Col 7) */}
          <div className="lg:col-span-7">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.1] shadow-2xl relative overflow-hidden">
              {/* Header Status */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${isSimulating ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-200">
                    {isSimulating ? 'AI Triage Engine Processing...' : 'Classification Result'}
                  </span>
                </div>
                <div className="text-xs font-mono text-indigo-400">
                  Model: Semantic Parser v1
                </div>
              </div>

              {/* Raw Ingested Text */}
              <div className="mb-5 p-3.5 rounded-xl bg-black/40 border border-white/[0.06]">
                <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">
                  Citizen Submission:
                </p>
                <p className="text-sm text-slate-200 italic">
                  "{selectedScenario.complaint}"
                </p>
              </div>

              {/* Classification Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                {/* Department Routing */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                    Assigned Department
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {selectedScenario.department}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Category: {selectedScenario.category}
                  </p>
                </div>

                {/* Priority & Severity */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                    Severity & Priority Index
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold font-mono text-white tabular-nums">
                      {selectedScenario.severity}
                      <span className="text-xs text-slate-500 font-normal">/100</span>
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded font-mono ${
                        selectedScenario.urgency === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : selectedScenario.urgency === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {selectedScenario.urgency}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-white/10 h-1.5 rounded-full mt-2.5 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-700 ${
                        selectedScenario.severity > 80
                          ? 'bg-rose-500'
                          : selectedScenario.severity > 50
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${selectedScenario.severity}%` }}
                    />
                  </div>
                </div>

                {/* Enforced SLA */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                    Enforced SLA Target
                  </p>
                  <p className="text-sm font-semibold text-indigo-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{selectedScenario.sla}</span>
                  </p>
                </div>

                {/* Automated Escalation */}
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                    Escalation Protocol
                  </p>
                  <p className="text-xs text-slate-300 leading-tight">
                    {selectedScenario.escalation}
                  </p>
                </div>
              </div>

              {/* Algorithmic Reasoning */}
              <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-500/20 text-xs text-indigo-200">
                <span className="font-semibold text-white">Algorithmic Decision Factor: </span>
                {selectedScenario.reasoning}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
