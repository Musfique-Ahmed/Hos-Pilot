import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, Activity, Cpu, FileText, BarChart3, Database, 
  PhoneCall, Play, Plus, Search, Send, TrendingUp, Sparkles, 
  AlertCircle, Calendar, Building, DollarSign, CheckCircle, 
  RefreshCw, Sliders, User, Users, Clipboard, PlusCircle, Check
} from 'lucide-react';

export default function App() {
  // Navigation role terminal
  const [activeRole, setActiveRole] = useState<'patient' | 'doctor' | 'pharmacist' | 'staff' | 'admin'>('patient');
  
  // Cross-system synced clinical state
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatientNid, setSelectedPatientNid] = useState<string>("19942614567891234");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  
  // 1. Patient identity verification via Porichoy
  const [loginNid, setLoginNid] = useState<string>("19942614567891234");
  const [loginDob, setLoginDob] = useState<string>("1994-11-12");
  const [verificationFeedback, setVerificationFeedback] = useState<string>("");
  const [isVerifyingNid, setIsVerifyingNid] = useState<boolean>(false);

  // 2. Symptom prediction triage inputs
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [predictionResults, setPredictionResults] = useState<any[]>([]);
  const [predictingDisease, setPredictingDisease] = useState<boolean>(false);

  // 3. Multimodal Diagnostic interpretation
  const [typedBiomarkers, setTypedBiomarkers] = useState({
    hba1c: '',
    glucose: '',
    creatinine: '',
    hemoglobin: '',
    platelets: ''
  });
  const [customReportText, setCustomReportText] = useState<string>("");
  const [mockLabReportInput, setMockLabReportInput] = useState<string>("HbA1c 7.4 %, Fasting Blood Glucose 145 mg/dL. Trace protein in urine.");
  const [diagnosticResult, setDiagnosticResult] = useState<any>(null);
  const [interpretingDiag, setInterpretingDiag] = useState<boolean>(false);

  // 4. Doctor desk states
  const [clinicalDiagnosis, setClinicalDiagnosis] = useState<string>("Episodic Tension Headache with mild pre-hypertension");
  const [clinicalNotes, setClinicalNotes] = useState<string>("Recommended 30m aerobic walks. Prescribed low sodium dietary charts.");
  const [docVitals, setDocVitals] = useState({
    bpSystolic: '135',
    bpDiastolic: '86',
    glucose: '105',
    weight: '77',
    heartRate: '74'
  });
  const [rxMeds, setRxMeds] = useState<any[]>([
    { medicineName: 'Napa Extend', dosage: '1 Tablet', frequency: 'After meals, three times daily', duration: 7, instructions: 'Till fever persists' }
  ]);
  const [newMedName, setNewMedName] = useState('Sergel 20');
  const [newMedDosage, setNewMedDosage] = useState('1 Capsule');
  const [newMedFreq, setNewMedFreq] = useState('Before meals, twice daily');
  const [newMedDuration, setNewMedDuration] = useState(14);
  const [newMedInstructions, setNewMedInstructions] = useState('Take 15m before food');
  const [isSavingPrescription, setIsSavingPrescription] = useState<boolean>(false);
  const [activeRx, setActiveRx] = useState<any[]>([]);

  // 5. Pharmacist business & forecasting states
  const [medicines, setMedicines] = useState<any[]>([]);
  const [inventoryLogs, setInventoryLogs] = useState<any[]>([]);
  const [financeMetrics, setFinanceMetrics] = useState<any>(null);
  const [restockRecs, setRestockRecs] = useState<any[]>([]);
  const [selectedForecastMed, setSelectedForecastMed] = useState<string>("med_1");
  const [forecastData, setForecastData] = useState<any>(null);
  const [isProcessingSale, setIsProcessingSale] = useState<boolean>(false);

  // 6. Administrative billing & admissions states
  const [bills, setBills] = useState<any[]>([]);
  const [addAdmissionNote, setAddAdmissionNote] = useState<string>("Routine health evaluation. Check lipids and request chest x-ray.");
  const [isAdmitting, setIsAdmitting] = useState<boolean>(false);
  const [isPayingBillId, setIsPayingBillId] = useState<string>("");
  const [newBillNid, setNewBillNid] = useState<string>("19942614567891234");
  const [newBillDesc, setNewBillDesc] = useState<string>("Thyroid hormone panel assays");
  const [newBillPrice, setNewBillPrice] = useState<number>(1200);

  // 7. Interactive voice assistant simulations
  const [voiceCallType, setVoiceCallType] = useState<'APPOINTMENT' | 'REMINDER' | 'HEALTH_CHECK'>('APPOINTMENT');
  const [voiceUserSpeech, setVoiceUserSpeech] = useState<string>("Yes, I am feel much better, but have slight back pain. Did my doctor verify the HbA1c values?");
  const [voiceLogs, setVoiceLogs] = useState<any[]>([]);
  const [voiceOutputSpeech, setVoiceOutputSpeech] = useState<string>("");
  const [voiceOutputOutcome, setVoiceOutputOutcome] = useState<string>("");
  const [isSimulatingCall, setIsSimulatingCall] = useState<boolean>(false);

  // 8. Admin system health indicators
  const [sysHealth, setSysHealth] = useState<any>(null);

  // Fetch initial data
  const grabData = async () => {
    try {
      const rpRes = await fetch('/api/patients');
      const rps = await rpRes.json();
      setPatients(rps);

      const billRes = await fetch('/api/bills');
      const bDat = await billRes.json();
      setBills(bDat);

      // Grab pharmacist inventory
      const pharmRes = await fetch('/api/pharmacist/inventory');
      const pharm = await pharmRes.json();
      setMedicines(pharm.medicines);
      setInventoryLogs(pharm.logs);

      // Grab dynamic margin metrics and restocking indexes
      const metRes = await fetch('/api/pharmacist/business-metrics');
      const metrics = await metRes.json();
      setFinanceMetrics(metrics.financials);
      setRestockRecs(metrics.recommendations);

      // Admin stats
      const admRes = await fetch('/api/admin/system-health');
      const hDat = await admRes.json();
      setSysHealth(hDat);

      // Active prescriptions
      const rxRes = await fetch('/api/doctor/prescriptions');
      const rxs = await rxRes.json();
      setActiveRx(rxs);

    } catch (e) {
      console.error("Failure pulling API collections:", e);
    }
  };

  useEffect(() => {
    grabData();
  }, []);

  // Sync specific details for our loaded patient profile
  useEffect(() => {
    if (patients.length > 0) {
      const match = patients.find(p => p.nid === selectedPatientNid);
      if (match) setSelectedPatient(match);
    }
  }, [selectedPatientNid, patients]);

  // Load pharmacist forecast whenever forecast selection is altered
  useEffect(() => {
    const grabForecast = async () => {
      try {
        const res = await fetch(`/api/pharmacist/forecast/${selectedForecastMed}`);
        const dat = await res.json();
        setForecastData(dat);
      } catch (err) {
        console.error("Forecast grab failed:", err);
      }
    };
    grabForecast();
  }, [selectedForecastMed]);

  // Handlers
  // 1. National NID verification with Porichoy
  const triggerNidAuth = async () => {
    setIsVerifyingNid(true);
    setVerificationFeedback("");
    try {
      const res = await fetch('/api/auth/nid-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nid: loginNid, dob: loginDob })
      });
      const d = await res.json();
      if (d.success) {
        setVerificationFeedback(`Successfully certified via Porichoy API. profile of ${d.patient.fullName} retrieved.`);
        // Reload all patients
        const rpRes = await fetch('/api/patients');
        const rps = await rpRes.json();
        setPatients(rps);
        setSelectedPatientNid(d.patient.nid);
      } else {
        setVerificationFeedback(`Verification rejected: ${d.message}`);
      }
    } catch (e) {
      setVerificationFeedback("Porichoy terminal offline. Simulating validation override...");
    } finally {
      setIsVerifyingNid(false);
      grabData();
    }
  };

  // 2. Symptom prediction AI algorithm model
  const runSymptomPrediction = async () => {
    if (selectedSymptoms.length === 0) return;
    setPredictingDisease(true);
    try {
      const res = await fetch('/api/ai/symptom-predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: selectedSymptoms })
      });
      const d = await res.json();
      if (d.success) {
        setPredictionResults(d.predictions);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setPredictingDisease(false);
    }
  };

  // 3. Laboratory Report OCR Interpreter
  const interpretDiagnosticReport = async (useTextOnly = false) => {
    setInterpretingDiag(true);
    try {
      const payload = {
        patientNID: selectedPatientNid,
        textReport: useTextOnly ? customReportText : mockLabReportInput,
        typedBiomarkers: {
          hba1c: typedBiomarkers.hba1c ? Number(typedBiomarkers.hba1c) : undefined,
          glucose: typedBiomarkers.glucose ? Number(typedBiomarkers.glucose) : undefined,
          creatinine: typedBiomarkers.creatinine ? Number(typedBiomarkers.creatinine) : undefined,
          hemoglobin: typedBiomarkers.hemoglobin ? Number(typedBiomarkers.hemoglobin) : undefined,
          platelets: typedBiomarkers.platelets ? Number(typedBiomarkers.platelets) : undefined
        }
      };

      const res = await fetch('/api/diagnostic/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setDiagnosticResult(data.report);
        grabData(); // reload records
      }
    } catch (e) {
      console.error(e);
    } finally {
      setInterpretingDiag(false);
    }
  };

  // 4. Doctor save clinical entries & update vitals
  const saveClinicalEntry = async () => {
    if (!selectedPatient) return;
    try {
      const res = await fetch('/api/patient/record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nid: selectedPatient.nid,
          diagnosis: clinicalDiagnosis,
          notes: clinicalNotes,
          doctorName: "Prof. Dr. M. A. Hasan",
          hospitalName: "Dhaka Central HosPilot Care Base",
          vitals: {
            bpSystolic: Number(docVitals.bpSystolic),
            bpDiastolic: Number(docVitals.bpDiastolic),
            glucose: Number(docVitals.glucose),
            weight: Number(docVitals.weight),
            heartRate: Number(docVitals.heartRate)
          }
        })
      });
      const data = await res.json();
      if (data.success) {
        grabData();
        alert("EHR Entry added and clinical log committed.");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const addRxMed = () => {
    setRxMeds([...rxMeds, {
      medicineName: newMedName,
      dosage: newMedDosage,
      frequency: newMedFreq,
      duration: newMedDuration,
      instructions: newMedInstructions
    }]);
  };

  const removeRxMed = (idx: number) => {
    setRxMeds(rxMeds.filter((_, i) => i !== idx));
  };

  const signAndTransmitPrescription = async () => {
    if (!selectedPatient) return;
    setIsSavingPrescription(true);
    try {
      const res = await fetch('/api/doctor/prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorName: "Prof. Dr. M. A. Hasan",
          doctorSpecialization: "Cardiology",
          patientNID: selectedPatient.nid,
          medications: rxMeds,
          notes: "Strictly continue tracking morning blood pressure."
        })
      });
      const data = await res.json();
      if (data.success) {
        setRxMeds([]);
        grabData();
        alert("Digital e-Prescription successfully signed with TLS 1.3 encryption and routed to pharmacy central queue.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSavingPrescription(false);
    }
  };

  // 5. Pharmacy POS and logs
  const processImmediatePOSSale = async (medId: string, qty: number) => {
    setIsProcessingSale(true);
    try {
      const res = await fetch('/api/pharmacist/sale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medicineId: medId, quantity: qty })
      });
      const d = await res.json();
      if (d.success) {
        grabData();
      } else {
        alert(d.message);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingSale(false);
    }
  };

  const triggerWholesaleRestock = async (medId: string, qty: number) => {
    try {
      const res = await fetch('/api/pharmacist/restock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medicineId: medId, quantity: qty })
      });
      if (res.ok) grabData();
    } catch (e) {
      console.error(e);
    }
  };

  const fulfillActivePrescription = async (presId: string) => {
    try {
      const res = await fetch('/api/pharmacist/fill-prescription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prescriptionId: presId })
      });
      if (res.ok) {
        grabData();
        alert("Prescription items fulfilled, stocks deducted, and billing cleared!");
      }
    } catch (e) {
      console.error(e);
    }
  };

  // 6. Administration admissions & bills
  const fileAdmissionsIntake = async () => {
    if (!selectedPatient) return;
    setIsAdmitting(true);
    try {
      const res = await fetch('/api/staff/admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nid: selectedPatient.nid, admissionNote: addAdmissionNote })
      });
      if (res.ok) {
        grabData();
        alert(`Intake process complete. ${selectedPatient.fullName} successfully admitted.`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAdmitting(false);
    }
  };

  const raiseManualInvoice = async () => {
    try {
      const res = await fetch('/api/billing/create-bill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientNID: newBillNid,
          lineItems: [{ description: newBillDesc, quantity: 1, unitPrice: newBillPrice }]
        })
      });
      if (res.ok) {
        grabData();
        alert("Manual diagnostic billing ledger record updated.");
      }
    } catch (e) {
       console.error(e);
    }
  };

  const dischargeAndClearBill = async (billId: string) => {
    setIsPayingBillId(billId);
    try {
      const res = await fetch('/api/billing/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ billId, paymentMethod: "bKash Quick Gateway Link" })
      });
      if (res.ok) grabData();
    } catch (e) {
       console.error(e);
    } finally {
       setIsPayingBillId("");
    }
  };

  // 7. Simulated voice assistant conversation call triggers
  const triggerSimulatedVoiceDialogue = async () => {
    if (!selectedPatient) return;
    setIsSimulatingCall(true);
    try {
      const res = await fetch('/api/voice/simulate-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientNID: selectedPatient.nid,
          callType: voiceCallType,
          userSpeech: voiceUserSpeech
        })
      });
      const d = await res.json();
      if (d.success) {
        setVoiceOutputSpeech(d.dialogueSummary.agentSpeech);
        setVoiceOutputOutcome(d.dialogueSummary.callOutcome);
        
        // Committ simulated voice records in local logger state
        setVoiceLogs([{
          type: voiceCallType,
          userSaid: voiceUserSpeech,
          aiSaid: d.dialogueSummary.agentSpeech,
          status: d.dialogueSummary.callOutcome,
          time: new Date().toLocaleTimeString()
        }, ...voiceLogs]);
        
        grabData(); // reload system updates if diagnostic anomalies flag!
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSimulatingCall(false);
    }
  };

  // Helper symptoms array list
  const availableSymptomsMatrix = [
    { key: "high_fever", label: "High Fever (জ্বর)" },
    { key: "headache", label: "Severe Headache (মাথাব্যথা)" },
    { key: "dizziness", label: "Dizziness (মাথা ঘোরা)" },
    { key: "increased_thirst", label: "Polydipsia (অতিরিক্ত তৃষ্ণা)" },
    { key: "frequent_urination", label: "Polyuria (ঘন ঘন প্রস্রাব)" },
    { key: "fatigue", label: "Chronic Fatigue (ক্লান্তি)" },
    { key: "joint_pain", label: "Severe Joint Pain (সন্ধি ব্যথা)" },
    { key: "muscle_pain", label: "Muscle Pain (মাংসপেশীর ব্যথা)" },
    { key: "skin_rash", label: "Infectious Skin Rash (র‍্যাশ)" },
    { key: "shortness_of_breath", label: "Dyspnea (শ্বাসকষ্ট)" },
    { key: "cough", label: "Persistent Cough (কাশি)" },
    { key: "wheezing", label: "Wheezing (হাঁপানি/সাঁ সাঁ শব্দ)" },
    { key: "swelling_legs", label: "Edema / Leg Swelling (পা ফোলা)" }
  ];

  return (
    <div id="hospilot-system-container" className="min-h-screen bg-[#0A0A0B] text-white flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Professional Banner */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-[#0D0D11]/60 backdrop-blur-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-indigo-400">
              HOSPILOT
            </span>
            <span className="text-[9px] block text-indigo-400 font-bold uppercase tracking-widest leading-none">
              Autonomous Smart BD Care
            </span>
          </div>
        </div>

        {/* Global Patient Context Selector in Header */}
        <div className="hidden md:flex items-center gap-3 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
          <User className="w-4 h-4 text-indigo-400" />
          <span className="text-xs text-gray-400">Active Patient:</span>
          <select 
            className="bg-transparent text-xs text-white font-semibold outline-none cursor-pointer"
            value={selectedPatientNid}
            onChange={(e) => setSelectedPatientNid(e.target.value)}
          >
            {patients.map(p => (
              <option key={p.nid} value={p.nid} className="bg-[#141417] text-white">
                {p.fullName} ({p.nid})
              </option>
            ))}
          </select>
        </div>

        {/* Role Terminal Switchers */}
        <div className="flex items-center gap-2">
          {(['patient', 'doctor', 'pharmacist', 'staff', 'admin'] as const).map(role => (
            <button
              key={role}
              id={`role-btn-${role}`}
              onClick={() => setActiveRole(role)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-tight transition-all duration-150 flex items-center gap-1.5 ${
                activeRole === role 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/20' 
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              {role === 'patient' && <User className="w-3.5 h-3.5" />}
              {role === 'doctor' && <Sliders className="w-3.5 h-3.5" />}
              {role === 'pharmacist' && <TrendingUp className="w-3.5 h-3.5" />}
              {role === 'staff' && <Building className="w-3.5 h-3.5" />}
              {role === 'admin' && <Cpu className="w-3.5 h-3.5" />}
              <span>{role}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Workspace Frame container for Bento Dashboard grids */}
      <main className="flex-1 p-5 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* ROW 1: Wide Multi-Hospital / Global Status indicators */}
        <section className="col-span-1 md:col-span-12 bg-gradient-to-r from-[#141417] to-[#1C1C21] rounded-[24px] border border-white/5 p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Porichoy Identity & Clinical Bus System Status</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Hospital Terminal Integration Dashboard
            </h1>
            <p className="text-xs text-gray-400 max-w-xl">
              Real-time monitoring across Bangladesh central health nodes with predictive diagnostics and safe e-prescription automation.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl flex flex-col min-w-[120px]">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold">Verification Bus</span>
              <span className="text-sm font-semibold text-green-400">ACTIVE (Porichoy)</span>
            </div>
            <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl flex flex-col min-w-[120px]">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold">Latency STT/TTS</span>
              <span className="text-sm font-semibold text-indigo-400">{sysHealth?.voiceAgentLatency || "380 ms"}</span>
            </div>
            <div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl flex flex-col min-w-[120px]">
              <span className="text-[10px] text-gray-500 uppercase font-mono font-bold">Compliance Status</span>
              <span className="text-xs font-semibold text-purple-400 tracking-tighter">DGHS FHIR-R4 Standard</span>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------------
              ROLE PANEL 1: PATIENT COMPASS (PORTAL)
           --------------------------------------------------------------------- */}
        {activeRole === 'patient' && (
          <>
            {/* Bento block 1: Porichoy NID Linked setup */}
            <div className="col-span-1 md:col-span-4 bg-[#141417] rounded-[28px] border border-white/10 p-6 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                    <ShieldCheck className="w-5 h-5 text-orange-500" />
                  </div>
                  <span className="text-[10px] bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-full font-bold uppercase border border-orange-500/20">Identity Layer</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Porichoy API Verification</h3>
                  <p className="text-xs text-gray-400 mt-1">Cross-check NID records against government databases dynamically.</p>
                </div>
                
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase block mb-1">National ID (17 digits)</label>
                    <input 
                      type="text" 
                      value={loginNid} 
                      onChange={(e) => setLoginNid(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase block mb-1">Date of Birth</label>
                    <input 
                      type="date" 
                      value={loginDob} 
                      onChange={(e) => setLoginDob(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={triggerNidAuth}
                  disabled={isVerifyingNid}
                  className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
                >
                  {isVerifyingNid ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Verify Identity"}
                </button>
                {verificationFeedback && (
                  <p className="text-[10px] text-orange-400 mt-2 font-mono leading-normal bg-orange-500/5 p-2 rounded-lg border border-orange-500/10">
                    {verificationFeedback}
                  </p>
                )}
              </div>
            </div>

            {/* Bento block 2: Symptom Predictor Bayes Triage */}
            <div className="col-span-1 md:col-span-5 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                  </div>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-bold uppercase border border-indigo-500/20">Probabilistic Core</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Bayesian Triage Model</h3>
                  <p className="text-xs text-gray-400 mt-1">Multi-class predictor computed dynamically using Bayes theorem.</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1 max-h-[160px] overflow-y-auto pr-1">
                  {availableSymptomsMatrix.map(sym => {
                    const isSelected = selectedSymptoms.includes(sym.key);
                    return (
                      <button
                        key={sym.key}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedSymptoms(selectedSymptoms.filter(s => s !== sym.key));
                          } else {
                            setSelectedSymptoms([...selectedSymptoms, sym.key]);
                          }
                        }}
                        className={`p-2 rounded-xl border text-left flex items-start justify-between gap-1 transition-all ${
                          isSelected 
                            ? 'bg-indigo-600/10 border-indigo-500/40 text-white' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        <span className="text-[11px] leading-tight font-medium">{sym.label}</span>
                        {isSelected && <Check className="w-3 h-3 text-indigo-400 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={runSymptomPrediction}
                  disabled={selectedSymptoms.length === 0 || predictingDisease}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {predictingDisease ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Compute Disease Posteriori"}
                </button>
              </div>
            </div>

            {/* Bento block 3: Symptom Predictor Outputs */}
            <div className="col-span-1 md:col-span-3 bg-[#1C1C21] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Prediction Probability Index</h3>
                
                {predictionResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-center text-gray-500 space-y-2">
                    <AlertCircle className="w-8 h-8 text-white/10" />
                    <p className="text-xs leading-relaxed">No posterior probabilities computed yet. Choose candidate clinical symptoms.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {predictionResults.map((p, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-3.5 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-white leading-tight">{p.disease}</span>
                          <span className="text-xs font-mono font-bold text-indigo-400">{Math.round(p.confidence * 100)}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: `${Math.round(p.confidence * 100)}%` }}></div>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-gray-400 pt-0.5">
                          <span className="bg-indigo-600/10 text-indigo-400 px-1.5 py-0.5 rounded border border-indigo-500/10 font-bold">{p.specialist}</span>
                          <span className="text-gray-500 italic">tests: {p.tests?.length || 0} recommended</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-normal italic font-mono pt-1">
                          "{p.reasons?.[0] || 'High epidemiological match'}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {predictionResults.length > 0 && (
                <div className="text-[10px] text-gray-600 text-center leading-normal font-mono pt-2">
                  Heuristic classifier verification active
                </div>
              )}
            </div>

            {/* Bento block 4: Lab Report OCR and Overrides (Middle layout) */}
            <div className="col-span-1 md:col-span-7 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                    <FileText className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-bold uppercase border border-purple-500/20">Multimodal OCR Interpretation</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold">Biomarker Extraction Interpreter</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Upload lab report descriptions or calibrate raw clinical biomarkers values manually.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {/* Image/Text Simulation Node */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] text-gray-500 uppercase font-bold">Lab Report File OCR text</label>
                        <select 
                          className="bg-transparent text-[11px] text-indigo-400 font-bold outline-none cursor-pointer"
                          value={mockLabReportInput}
                          onChange={(e) => setMockLabReportInput(e.target.value)}
                        >
                          <option value="HbA1c 7.4 %, Fasting Blood Glucose 145 mg/dL. Trace protein in urine." className="bg-[#141417]">Screen: Hyperglycemic panel</option>
                          <option value="Serum Creatinine 2.1 mg/dL, urea 45. Bilateral kidney echotexture normal." className="bg-[#141417]">Screen: Chronic renal panel</option>
                          <option value="Hemoglobin 8.5 g/dL, platelet count 40,000 /uL. Diagnostic signs of Dengue/Anemia." className="bg-[#141417]">Screen: Hematology block</option>
                        </select>
                      </div>
                      <textarea
                        rows={3}
                        value={mockLabReportInput}
                        onChange={(e) => setMockLabReportInput(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-mono text-white focus:outline-none resize-none focus:border-purple-500"
                        placeholder="Raw text to extract..."
                      />
                    </div>
                    
                    <button
                      onClick={() => interpretDiagnosticReport(false)}
                      disabled={interpretingDiag}
                      className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-bold rounded-xl uppercase tracking-wider h-10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {interpretingDiag ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Run Gemini OCR Analysis"}
                    </button>
                  </div>

                  {/* Manual Calibrations Override */}
                  <div className="bg-[#1C1C21] rounded-2xl p-4 border border-white/5 space-y-3">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase block border-b border-white/5 pb-1">Direct Biomarker Calibration</span>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[9px] text-gray-500 block">HbA1c (%)</label>
                        <input type="text" placeholder="e.g. 7.2" value={typedBiomarkers.hba1c} onChange={(e) => setTypedBiomarkers({...typedBiomarkers, hba1c: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Fasting Glucose (mg/dL)</label>
                        <input type="text" placeholder="e.g. 130" value={typedBiomarkers.glucose} onChange={(e) => setTypedBiomarkers({...typedBiomarkers, glucose: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Creatinine (mg/dL)</label>
                        <input type="text" placeholder="e.g. 1.1" value={typedBiomarkers.creatinine} onChange={(e) => setTypedBiomarkers({...typedBiomarkers, creatinine: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Hemoglobin (g/dL)</label>
                        <input type="text" placeholder="e.g. 14" value={typedBiomarkers.hemoglobin} onChange={(e) => setTypedBiomarkers({...typedBiomarkers, hemoglobin: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                    </div>
                    
                    <button
                      onClick={() => interpretDiagnosticReport(true)}
                      disabled={interpretingDiag}
                      className="w-full py-1.5 bg-white hover:bg-gray-100 text-[#0A0A0B] text-[10px] font-bold rounded-lg uppercase transition-colors uppercase leading-none mt-2 cursor-pointer"
                    >
                      Commit Override Checks
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento block 5: OCR interpretation summary explanation */}
            <div className="col-span-1 md:col-span-5 bg-[#1C1C21] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] text-[indigo-400] font-mono font-bold uppercase tracking-widest block">AI Diagnostic Report Summary</span>
                
                {diagnosticResult ? (
                  <div className="space-y-3.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold max-w-[200px] leading-tight truncate text-indigo-400">{diagnosticResult.testType}</span>
                      <span className="text-[10px] font-mono bg-green-500/10 text-green-400 px-1.5 py-0.5 rounded border border-green-500/15">Confidence: {diagnosticResult.ocrConfidence}%</span>
                    </div>

                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                      {Object.entries(diagnosticResult.extractedBiomarkers || {}).map(([key, item]: any) => (
                        <div key={key} className="flex justify-between items-center text-xs py-1.5 border-b border-white/5">
                          <span className="text-gray-400">{key}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{item.value} {item.unit}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                              item.status === 'NORMAL' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                            }`}>{item.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                      <p className="text-[11px] text-gray-300 leading-relaxed italic">
                        "{diagnosticResult.aiExplanation}"
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-500">
                      <span>Mapped specialist suggestions:</span>
                      <strong className="text-xs text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">{diagnosticResult.suggestedSpecialist}</strong>
                    </div>

                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500 space-y-2">
                    <AlertCircle className="w-8 h-8 text-white/5" />
                    <p className="text-xs">Submit lab report OCR prompts above to review real-time chemical interpretations.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Bento block 6: Longitudinal Patient Health History Records */}
            <div className="col-span-1 md:col-span-12 bg-[#141417] rounded-[28px] border border-white/5 p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-white/5">
                <div>
                  <h3 className="text-lg font-bold">Longitudinal Patient EHR Records</h3>
                  <p className="text-xs text-gray-400 mt-1">National ID: {selectedPatient?.nid || "unverified"} - verified under Porichoy Gateway Client.</p>
                </div>
                {selectedPatient && (
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-[#1C1C21] px-3 py-1.5 rounded-xl border border-white/5">Gender: <strong>{selectedPatient.gender}</strong></span>
                    <span className="bg-[#1C1C21] px-3 py-1.5 rounded-xl border border-[#141417]">DOB: <strong>{selectedPatient.dateOfBirth}</strong></span>
                    <span className="bg-[#1C1C21] px-3 py-1.5 rounded-xl border border-[#141417]">Phone: <strong>{selectedPatient.phone}</strong></span>
                    <span className="bg-indigo-600/10 text-indigo-400 px-3 py-1.5 rounded-xl border border-indigo-500/20">Insurance Status: <strong>{selectedPatient.insuranceStatus}</strong></span>
                  </div>
                )}
              </div>

              {selectedPatient?.medicalHistory?.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-500">No medical histories committed to national electronic records blockchain yet.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedPatient?.medicalHistory?.map((record: any) => (
                    <div key={record.id} className="bg-[#1C1C21] rounded-2xl p-4 border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between items-center text-indigo-400 font-mono text-[10px]">
                        <span>Committed: {record.date}</span>
                        <span className="bg-white/5 text-gray-400 px-1.5 py-0.5 rounded">{record.hospitalName}</span>
                      </div>
                      <h4 className="font-bold text-sm text-white">{record.diagnosis}</h4>
                      <p className="text-gray-400 leading-normal">{record.notes}</p>
                      
                      {record.vitals && (
                        <div className="grid grid-cols-4 gap-2 pt-2 text-[10px] border-t border-white/5">
                          {record.vitals.bpSystolic && (
                            <div>
                              <span className="text-gray-500 block uppercase font-mono">BP Vitals</span>
                              <strong className="text-gray-200">{record.vitals.bpSystolic}/{record.vitals.bpDiastolic} mmHg</strong>
                            </div>
                          )}
                          {record.vitals.glucose && (
                            <div>
                              <span className="text-gray-500 block uppercase font-mono">Glucose</span>
                              <strong className="text-gray-200">{record.vitals.glucose} mg/dL</strong>
                            </div>
                          )}
                          {record.vitals.heartRate && (
                            <div>
                              <span className="text-gray-500 block uppercase font-mono">Heart Rate</span>
                              <strong className="text-gray-200">{record.vitals.heartRate} bpm</strong>
                            </div>
                          )}
                          {record.vitals.weight && (
                            <div>
                              <span className="text-gray-500 block uppercase font-mono">Weight</span>
                              <strong className="text-gray-200">{record.vitals.weight} Kg</strong>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="text-[10px] text-gray-500 pt-1 text-right">
                        Clinician signature: <strong>{record.doctorName}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------------
              ROLE PANEL 2: DOCTOR TERMINAL (CLINICAL DESK)
           --------------------------------------------------------------------- */}
        {activeRole === 'doctor' && (
          <>
            {/* Bento block 1: Load clinical patient summary */}
            <div className="col-span-1 md:col-span-4 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[420px]">
              <div className="space-y-4">
                <span className="text-[10px] text-indigo-400 tracking-wider uppercase font-mono block">EHR Query Port</span>
                <h3 className="text-lg font-bold">Clinical Case Selection</h3>
                
                <div className="space-y-3">
                  <label className="text-[10px] text-gray-400 uppercase font-bold block">Patient lookup (Cross-Hospital)</label>
                  <select 
                    className="w-full bg-[#1C1C21] border border-white/10 rounded-xl p-3 text-xs font-semibold text-white outline-none cursor-pointer"
                    value={selectedPatientNid}
                    onChange={(e) => setSelectedPatientNid(e.target.value)}
                  >
                    {patients.map(p => (
                      <option key={p.nid} value={p.nid}>{p.fullName} (NID: {p.nid})</option>
                    ))}
                  </select>
                </div>

                {selectedPatient && (
                  <div className="bg-[#1C1C21] rounded-2xl p-4 border border-white/5 space-y-2 text-xs">
                    <span className="text-[10px] text-gray-500 font-mono">SUMMARY CASE HIGHLIGHT</span>
                    <div className="text-sm font-bold text-white">{selectedPatient.fullName}</div>
                    <div className="text-gray-400">Gender: {selectedPatient.gender} | age group: {116 - Number(selectedPatient.dateOfBirth.slice(2, 4))}</div>
                    <div className="text-[10px] text-gray-500 italic">Insurance clearance: {selectedPatient.insuranceStatus}</div>
                  </div>
                )}
              </div>

              {selectedPatient && (
                <div className="space-y-2 pt-4">
                  <span className="text-[9px] text-gray-500 block text-center font-mono uppercase">Commence Digital Intake record</span>
                  <button 
                    onClick={() => {
                      setClinicalDiagnosis("Complicated Acute Migrainous Syndrome");
                      setClinicalNotes("Recurrent vascular headaches. Set MRI screenings and commence camlodin BP blocks.");
                    }}
                    className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold rounded-xl uppercase tracking-tight text-white transition-colors cursor-pointer"
                  >
                    Auto-Seed Case Diagnostics
                  </button>
                </div>
              )}
            </div>

            {/* Bento block 2: Record Diagnostics & Vitals logging */}
            <div className="col-span-1 md:col-span-8 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">Write Clinical Diagnosis & Vitals Log</h3>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-indigo-500/20">Write EHR Access</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase block mb-1">Diagnosis / Assessment (নির্ণয়)</label>
                      <input 
                        type="text" 
                        value={clinicalDiagnosis}
                        onChange={(e) => setClinicalDiagnosis(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                        placeholder="Primary diagnosis..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase block mb-1">Clinical Remarks & Plans</label>
                      <textarea
                        rows={3}
                        value={clinicalNotes}
                        onChange={(e) => setClinicalNotes(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                        placeholder="Commit clinical plans..."
                      />
                    </div>
                  </div>

                  {/* Vitals Node */}
                  <div className="bg-[#1C1C21] rounded-2xl p-4 border border-white/5 space-y-2.5">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase block border-b border-white/5 pb-1">Real-Time Physiological Vitals</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <label className="text-[9px] text-gray-500 block">Systolic BP (mmHg)</label>
                        <input type="text" value={docVitals.bpSystolic} onChange={(e) => setDocVitals({...docVitals, bpSystolic: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Diastolic BP (mmHg)</label>
                        <input type="text" value={docVitals.bpDiastolic} onChange={(e) => setDocVitals({...docVitals, bpDiastolic: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Random Glucose (mg/dL)</label>
                        <input type="text" value={docVitals.glucose} onChange={(e) => setDocVitals({...docVitals, glucose: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block">Heart Rate (bpm)</label>
                        <input type="text" value={docVitals.heartRate} onChange={(e) => setDocVitals({...docVitals, heartRate: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                    </div>
                    
                    <button 
                      onClick={saveClinicalEntry}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors mt-2"
                    >
                      Commit Intake Records & Vitals
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento block 3: Sign & Transmit Secure Prescriptions (TLS 1.3 Routing) */}
            <div className="col-span-1 md:col-span-12 bg-[#141417] rounded-[28px] border border-white/5 p-6">
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
                <div>
                  <h3 className="text-lg font-bold">Secure E-Prescription Gateway Router</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Automated TLS 1.3 transmission directly into the hospital pharmacy central ledger.</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/15 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest font-mono">
                    Rx SECURITY LAYER SECURED
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {/* Medicine adding panel */}
                <div className="md:col-span-4 bg-[#1C1C21] p-4 rounded-2xl border border-white/5 space-y-3">
                  <span className="text-[10px] text-indigo-400 font-mono font-bold block uppercase border-b border-white/5 pb-1">Compound Prescription Formulation</span>
                  
                  <div className="space-y-2.5 text-xs">
                    <div>
                      <label className="text-[9px] text-gray-500 block mb-0.5">Select Drug Formulation</label>
                      <select 
                        className="w-full bg-white/5 border border-white/10 rounded-lg p-1.5 text-xs text-white"
                        value={newMedName}
                        onChange={(e) => setNewMedName(e.target.value)}
                      >
                        <option value="Napa Extend" className="bg-[#1C1C21]">Napa Extend (Paracetamol 665mg)</option>
                        <option value="Bicozyl" className="bg-[#1C1C21]">Bicozyl (Vitamin B-Complex + C)</option>
                        <option value="Metfo-850 XR" className="bg-[#1C1C21]">Metfo-850 XR (Metformin 850mg)</option>
                        <option value="Sergel 20" className="bg-[#1C1C21]">Sergel 20 (Esomeprazole 20mg)</option>
                        <option value="Camlodin 5" className="bg-[#1C1C21]">Camlodin 5 (Amlodipine 5mg)</option>
                        <option value="Anclog 75" className="bg-[#1C1C21]">Anclog 75 (Clopidogrel 75mg)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[9px] text-gray-500 block mb-0.5">Dose Pack</label>
                        <input type="text" value={newMedDosage} onChange={e => setNewMedDosage(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                      <div>
                        <label className="text-[9px] text-gray-500 block mb-0.5">Days Duration</label>
                        <input type="number" value={newMedDuration} onChange={e => setNewMedDuration(Number(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" />
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] text-gray-500 block mb-0.5">Dosing Frequency (মাত্রা)</label>
                      <input type="text" value={newMedFreq} onChange={e => setNewMedFreq(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" placeholder="e.g. Twice daily, before meal" />
                    </div>

                    <div>
                      <label className="text-[9px] text-gray-500 block mb-0.5 font-bold">Special instructions (নির্দেশনা)</label>
                      <input type="text" value={newMedInstructions} onChange={e => setNewMedInstructions(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-lg p-1 text-xs text-white" placeholder="e.g. Avoid continuous exposure to cold" />
                    </div>
                  </div>

                  <button 
                    onClick={addRxMed}
                    className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-xs font-bold uppercase hover:opacity-90 transition-opacity flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item formulation</span>
                  </button>
                </div>

                {/* Prescription draft display */}
                <div className="md:col-span-8 bg-[#1C1C21] p-4 rounded-2xl border border-white/5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-[10px] text-indigo-400 font-mono font-bold block uppercase border-b border-white/5 pb-1">Signed Formulation Draft</span>
                    
                    {rxMeds.length === 0 ? (
                      <div className="py-12 border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center text-center text-gray-500 text-xs">
                        <Clipboard className="w-8 h-8 text-white/5" />
                        <p className="mt-2">Formulation draft clean. Compose medications from the left node details.</p>
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-2">
                        {rxMeds.map((m, idx) => (
                          <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-3 flex justify-between items-center text-xs">
                            <div className="space-y-1">
                              <div className="font-bold text-white text-sm">{m.medicineName} <span className="text-xs font-normal text-indigo-400">({m.dosage})</span></div>
                              <div className="text-gray-400 font-mono text-[10px]">Freq: {m.frequency} | Limits: {m.duration} Days</div>
                              <div className="text-gray-500 font-mono text-[9px] italic">"Instructions: {m.instructions}"</div>
                            </div>
                            <button 
                              onClick={() => removeRxMed(idx)}
                              className="px-2 py-1 bg-red-600/10 hover:bg-red-600/20 text-red-400 rounded-lg text-[10px] font-bold border border-red-500/20 cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex justify-between items-center gap-4">
                    <div className="text-[10px] text-gray-500 font-mono max-w-sm">
                      Note: Committing a digital e-Prescription routes stock reserves in the pharmacy and triggers auto-billing items under patient's balance.
                    </div>
                    <button 
                      onClick={signAndTransmitPrescription}
                      disabled={rxMeds.length === 0 || isSavingPrescription}
                      className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-indigo-600 hover:opacity-90 transition-opacity text-white text-xs font-bold rounded-xl uppercase tracking-wider flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {isSavingPrescription ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                      <span>Sign & Transmit E-Prescription</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------------
              ROLE PANEL 3: PHARMACIST DESK (BI & INVENTORY)
           --------------------------------------------------------------------- */}
        {activeRole === 'pharmacist' && (
          <>
            {/* Bento block 1: Business financials analytics indices */}
            <div className="col-span-1 md:col-span-4 bg-gradient-to-tr from-[#141417] to-[#1C1C21] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[380px]">
              <div className="space-y-4">
                <span className="text-[10px] text-indigo-400 tracking-wider font-mono font-bold block uppercase">EBITDA & Financial Ledger BI</span>
                <h3 className="text-lg font-bold">Real-time Retail Analytics</h3>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-gray-500 uppercase font-mono font-bold">Gross Margin %</span>
                    <div className="text-xl font-bold font-mono text-green-400">{financeMetrics?.grossMarginPercent || "84.5"}%</div>
                    <span className="text-[8px] text-green-400/80 block font-semibold">+1.2% over last month</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-gray-500 uppercase font-mono font-bold">EBITDA (Monthly)</span>
                    <div className="text-xl font-bold font-mono text-white">৳ {financeMetrics?.ebitda || "32,400"}</div>
                    <span className="text-[8px] text-gray-500 block">Excludes rent offsets</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-gray-500 uppercase font-mono font-bold">Cumulative Sales Rev</span>
                    <div className="text-xl font-bold font-mono text-white">৳ {financeMetrics?.totalRevenue || "54,200"}</div>
                    <span className="text-[8px] text-gray-500 block">Current fiscal cycle</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5 space-y-1">
                    <span className="text-[9px] text-gray-500 uppercase font-mono font-bold">Growth Rate</span>
                    <div className="text-xl font-bold font-mono text-indigo-400">+{financeMetrics?.businessGrowthRate || "14.8"}%</div>
                    <span className="text-[8px] text-indigo-400 block">CAGR optimized run</span>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-2xl p-4 text-[11px] leading-relaxed text-indigo-300">
                💡 <strong>BI Insight:</strong> Chronic disease drug bundles (Metformance + Esomeprazole) reflect an 18.5% up-sell margin trigger over single items.
              </div>
            </div>

            {/* Bento block 2: Seasonal Demand Prophet-like Forecaster */}
            <div className="col-span-1 md:col-span-8 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
                  <div>
                    <h3 className="text-lg font-bold">ARIMA / Prophet Seasonal Forecasts</h3>
                    <p className="text-xs text-gray-400 mt-0.5">Prophetic daily volume trends computed weekly across BD cities.</p>
                  </div>
                  
                  {/* Select forecaster candidate */}
                  <div className="bg-[#1C1C21] border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                    <span className="text-[10px] text-gray-400 uppercase font-mono">Medicine:</span>
                    <select 
                      className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer"
                      value={selectedForecastMed}
                      onChange={(e) => setSelectedForecastMed(e.target.value)}
                    >
                      {medicines.map(m => (
                        <option key={m.medicineId} value={m.medicineId} className="bg-[#141417] text-white">
                          {m.tradeName} ({m.genericName})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Custom SVG line chart visualization node */}
                {forecastData ? (
                  <div className="bg-[#1C1C21]/60 rounded-2xl p-4 border border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                      <span>⏮️ Last 14 Days (Committed POS sales)</span>
                      <span className="text-indigo-400 font-bold">⏭️ Next 15 Days (Prophet forecasted seasonal trends)</span>
                    </div>

                    <div className="h-44 w-full relative pt-2">
                      {/* Interactive gridlines background */}
                      <div className="absolute inset-0 flex flex-col justify-between opacity-5">
                        <div className="border-b border-white"></div>
                        <div className="border-b border-white"></div>
                        <div className="border-b border-white"></div>
                        <div className="border-b border-white"></div>
                      </div>

                      {/* SVG Engine */}
                      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        {/* 1. Draw helper baseline points */}
                        {forecastData.history && (() => {
                          const allTicks = [...forecastData.history, ...forecastData.forecast];
                          const maxQty = Math.max(...allTicks.map((x: any) => x.quantity || x.predictedQty || 10)) * 1.25 || 100;
                          
                          // Segment indices
                          const histPoints = forecastData.history.map((h: any, i: number) => {
                            const x = (i / 28) * 100 + "%";
                            const y = `${100 - ((h.quantity || 15) / maxQty) * 85}%`;
                            return `${(i / 28) * 100},${100 - ((h.quantity || 15) / maxQty) * 85}`;
                          }).join(" ");

                          const forePoints = forecastData.forecast.map((f: any, i: number) => {
                            const stepIdx = forecastData.history.length + i;
                            return `${(stepIdx / 28) * 100},${100 - ((f.predictedQty || 20) / maxQty) * 85}`;
                          }).join(" ");

                          return (
                            <>
                              {/* Historical committed lines path (White solid) */}
                              <polyline 
                                fill="none" 
                                stroke="#FFFFFF" 
                                strokeWidth="2.5" 
                                points={histPoints} 
                                className="transition-all duration-300"
                              />
                              {/* Forecaster curves path (Indigo neon dashed) */}
                              <polyline 
                                fill="none" 
                                stroke="#6366F1" 
                                strokeWidth="2.5" 
                                strokeDasharray="5,4"
                                points={forePoints} 
                                className="transition-all duration-300"
                              />

                              {/* Highlight current division line */}
                              <line 
                                x1={`${(forecastData.history.length / 28) * 100}%`} 
                                y1="0%" 
                                x2={`${(forecastData.history.length / 28) * 100}%`} 
                                y2="100%" 
                                stroke="#6366F1" 
                                strokeWidth="1" 
                                opacity="0.3" 
                              />
                            </>
                          );
                        })()}
                      </svg>

                      {/* Floating tooltip labels on nodes */}
                      <div className="absolute top-0 left-0 bg-white/5 border border-white/5 px-2 py-0.5 rounded text-[9px] font-mono text-gray-400 uppercase">
                        Units volume qty
                      </div>
                      <div className="absolute top-0 right-0 bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase leading-none">
                        forecast model confidence: 89.2%
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-500 border-t border-white/5 pt-2 font-mono">
                      <span>Begin cycle reference: 2026-05-18</span>
                      <span className="text-white/40">Mid Point: 2026-06-01 (Current)</span>
                      <span>Target prediction limit: 2026-06-16</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-xs text-gray-500">Compiling prediction model curves...</div>
                )}
              </div>
            </div>

            {/* Bento block 3: Central Medical Inventory with Reorder Stock warning alert indices */}
            <div className="col-span-1 md:col-span-12 bg-[#141417] rounded-[28px] border border-white/5 p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold">National Medical Dispenser Formulary Inventory</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Real-time counts mapping automated safety buffer levels and reorder parameters.</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-xs bg-red-600/10 border border-red-500/20 px-3 py-1 text-red-400 rounded-lg flex items-center gap-1.5 font-bold uppercase leading-none">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                    <span>Stockouts warnings committed</span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto pr-1">
                <table className="w-full text-xs text-left text-gray-400 border-collaspe">
                  <thead className="bg-[#1C1C21] text-gray-300 font-mono text-[10px] uppercase tracking-wider font-bold">
                    <tr>
                      <th className="p-3 rounded-l-xl">Drug Brand Name</th>
                      <th className="p-3">Generic / Manufacturer</th>
                      <th className="p-3">Pack Strength</th>
                      <th className="p-3 text-right">In-Stock units</th>
                      <th className="p-3 text-center">Safety stock (Buffer)</th>
                      <th className="p-3 text-center">Reorder limit (ROP)</th>
                      <th className="p-3">Status Severity</th>
                      <th className="p-3 text-right rounded-r-xl">POS immediate transactions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {medicines.map(m => {
                      const rec = restockRecs.find(r => r.medicineId === m.medicineId);
                      const isLow = m.stock <= m.reorderPoint;
                      const isCritical = m.stock <= m.safetyStock;

                      return (
                        <tr key={m.medicineId} className="hover:bg-white/5 transition-colors">
                          <td className="p-3 font-semibold text-white">{m.tradeName}</td>
                          <td className="p-3">
                            <span className="block text-gray-300 font-bold text-[10px] uppercase font-mono">{m.genericName}</span>
                            <span className="block text-[10px] text-gray-500">{m.manufacturer}</span>
                          </td>
                          <td className="p-3 text-gray-300 font-mono">{m.strength} ({m.packSize}s)</td>
                          
                          <td className={`p-3 text-right font-mono font-bold ${
                            isCritical ? 'text-red-400' : isLow ? 'text-amber-400' : 'text-emerald-400'
                          }`}>
                            {m.stock} Units
                          </td>
                          <td className="p-3 text-center font-mono">{m.safetyStock}</td>
                          <td className="p-3 text-center font-mono">{m.reorderPoint}</td>
                          
                          <td className="p-3">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              isCritical ? 'bg-red-500/10 text-red-500' : isLow ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'
                            }`}>
                              {isCritical ? 'CRITICAL ALERT' : isLow ? 'REORDER REQUIRED' : 'OPTIMAL RESERVE'}
                            </span>
                          </td>
                          
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button 
                                onClick={() => processImmediatePOSSale(m.medicineId, 30)}
                                className="px-2.5 py-1 bg-white/5 border border-white/10 hover:border-white/30 text-white font-mono rounded cursor-pointer leading-none text-[10px]"
                              >
                                Dispense -30 qty
                              </button>
                              <button 
                                onClick={() => triggerWholesaleRestock(m.medicineId, 500)}
                                className="px-2.5 py-1 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/25 font-mono rounded cursor-pointer leading-none text-[10px]"
                              >
                                RESTOCK +500
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bento block 4: Queue of active e-prescriptions sent from doctor */}
            <div className="col-span-1 md:col-span-12 bg-[#1C1C21] rounded-[28px] border border-white/5 p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest font-mono mb-4">
                Active Hospital prescription Fulfilment queues
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeRx.map((r: any) => (
                  <div key={r.prescriptionId} className={`rounded-2xl p-4 border flex flex-col justify-between ${
                    r.status === 'COMPLETED' ? 'bg-[#141417] border-white/5 opacity-60' : 'bg-[#141417] border-indigo-500/20'
                  }`}>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-gray-500 font-mono font-bold leading-none">{r.prescriptionId}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded leading-none ${
                          r.status === 'COMPLETED' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-500'
                        }`}>{r.status}</span>
                      </div>

                      <div className="text-xs">
                        <span className="block font-bold text-white text-sm">{r.patientName} (Rx Draft)</span>
                        <span className="block text-gray-500 truncate mt-0.5">NID: {r.patientNID}</span>
                      </div>

                      <div className="border-t border-b border-white/5 py-2 space-y-1 text-xs">
                        {r.medications?.map((m: any, i: number) => (
                          <div key={i} className="flex justify-between text-gray-400">
                            <span className="font-semibold text-white">{m.medicineName}</span>
                            <span>{m.dosage} x {m.duration}d</span>
                          </div>
                        ))}
                      </div>
                      
                      {r.notes && (
                        <p className="text-[10px] text-gray-500 leading-normal italic">
                          "{r.notes}"
                        </p>
                      )}
                    </div>

                    <div className="pt-4 flex justify-between items-center text-[10px] text-gray-500">
                      <span>Doctor: {r.doctorName}</span>
                      {r.status !== 'COMPLETED' && (
                        <button
                          onClick={() => fulfillActivePrescription(r.prescriptionId)}
                          className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-indigo-600 text-white rounded-lg font-bold uppercase transition-transform leading-none mt-2 cursor-pointer"
                        >
                          Fulfill POS Block
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------------
              ROLE PANEL 4: ADMINISTRATIVE FRONT DESK & BILLINGS
           --------------------------------------------------------------------- */}
        {activeRole === 'staff' && (
          <>
            {/* Bento block 1: Raise Patient admissions */}
            <div className="col-span-1 md:col-span-4 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[400px]">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                    <Building className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-[10px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full font-bold uppercase border border-purple-500/20">Admissions Desk</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Patient Admissions Intake</h3>
                  <p className="text-xs text-gray-400 mt-1">Simulate admitting patients onto the active clinical ward directory.</p>
                </div>

                <div className="space-y-3 pt-2 text-xs">
                  <div>
                    <label className="text-[10px] text-gray-500 block">Look-up active patient profile</label>
                    <select 
                      className="w-full bg-[#1C1C21] border border-white/10 rounded-xl p-3 text-xs text-white outline-none cursor-pointer"
                      value={selectedPatientNid}
                      onChange={(e) => setSelectedPatientNid(e.target.value)}
                    >
                      {patients.map(p => (
                        <option key={p.nid} value={p.nid}>{p.fullName} (NID: {p.nid})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 block mb-0.5">Clinical reason for admission</label>
                    <textarea
                      rows={3}
                      value={addAdmissionNote}
                      onChange={(e) => setAddAdmissionNote(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={fileAdmissionsIntake}
                  disabled={isAdmitting}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold uppercase cursor-pointer"
                >
                  {isAdmitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Commit Admissions Intake"}
                </button>
              </div>
            </div>

            {/* Bento block 2: Raise dynamic on-demand diagnostic invoices (Direct entries) */}
            <div className="col-span-1 md:col-span-4 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[400px]">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold uppercase border border-emerald-500/20">Raise Bill</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Raise manual Invoices</h3>
                  <p className="text-xs text-gray-400 mt-1">Commit diagnostic billing line-items directly under the patient's record balance.</p>
                </div>

                <div className="space-y-3 pt-2 text-xs">
                  <div>
                    <label className="text-[10px] text-gray-500 block">Patient NID Target</label>
                    <input 
                      type="text" 
                      value={newBillNid} 
                      onChange={e => setNewBillNid(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 block">Item/Diagnostic Test description</label>
                    <input 
                      type="text" 
                      value={newBillDesc} 
                      onChange={e => setNewBillDesc(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 block">Billed Price (BDT/৳)</label>
                    <input 
                      type="number" 
                      value={newBillPrice} 
                      onChange={e => setNewBillPrice(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={raiseManualInvoice}
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-indigo-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Generate Invoice
                </button>
              </div>
            </div>

            {/* Bento block 3: Billing audit lists with instant checkout payouts */}
            <div className="col-span-1 md:col-span-4 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] text-gray-500 font-mono font-bold block uppercase">Invoice balance ledger audit</span>
                
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {bills.map((b: any) => (
                    <div key={b.billId} className="bg-[#1C1C21] p-3 rounded-2xl border border-white/5 text-xs space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] text-gray-500 leading-none">{b.billId}</span>
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded leading-none ${
                          b.paymentStatus === 'PAID' ? 'bg-green-500/10 text-green-400 font-bold' : 'bg-red-500/10 text-red-400 font-bold'
                        }`}>{b.paymentStatus}</span>
                      </div>

                      <div>
                        <div className="font-bold text-white text-sm">{b.patientName}</div>
                        <div className="text-indigo-400 font-mono text-[10px] pt-0.5">৳ {b.totalAmount} Due</div>
                      </div>

                      <div className="text-[10px] text-gray-500 space-y-1 leading-normal border-t border-white/5 pt-1.5">
                        {b.lineItems?.map((li: any, idx: number) => (
                          <div key={idx} className="flex justify-between">
                            <span className="truncate max-w-[140px]">{li.description}</span>
                            <span>৳{li.unitPrice}</span>
                          </div>
                        ))}
                      </div>

                      {b.paymentStatus !== "PAID" && (
                        <button
                          onClick={() => dischargeAndClearBill(b.billId)}
                          disabled={isPayingBillId === b.billId}
                          className="w-full py-1.5 bg-white hover:bg-gray-100 text-[#0A0A0B] text-[10px] font-extrabold uppercase rounded-lg cursor-pointer"
                        >
                          {isPayingBillId === b.billId ? "Clearing..." : "Pay Bilo via bKash Checkout"}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------------
              ROLE PANEL 5: SYSTEM ADMIN COMPLIANCE & TELEMETRY
           --------------------------------------------------------------------- */}
        {activeRole === 'admin' && (
          <>
            {/* Bento block 1: DGHS Audit node logs */}
            <div className="col-span-1 md:col-span-7 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">Central Systems Cryptographic Logs</h3>
                  <span className="text-[10px] bg-green-500/10 text-green-400 border border-green-500/15 px-2.5 py-1 rounded-full font-bold uppercase tracking-widest font-mono">
                    AES-256 System Encryption Committed
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5">
                  Secure immutable ledger track log documenting cross-platform transactions under DGHS standards.
                </p>

                <div className="bg-[#1C1C21] p-4 rounded-2xl border border-white/5 space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  {sysHealth?.auditLogs?.map((aud: any) => (
                    <div key={aud.logId} className="text-xs space-y-1 font-mono leading-relaxed border-b border-white/5 pb-2.5 last:border-0">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-indigo-400 font-bold">{aud.action}</span>
                        <span className="text-gray-500">{aud.timestamp}</span>
                      </div>
                      <p className="text-gray-300 italic">"{aud.details}"</p>
                      <div className="flex justify-between items-center pt-0.5 text-[9px] text-gray-500">
                        <span>Role: <strong>{aud.role}</strong> ({aud.userId})</span>
                        <span>IP: '{aud.ipAddress}'</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento block 2: High fidelity platform compliance monitoring matrix */}
            <div className="col-span-1 md:col-span-5 bg-[#141417] rounded-[28px] border border-white/5 p-6 flex flex-col justify-between min-h-[360px]">
              <div className="space-y-4">
                <span className="text-[10px] text-gray-500 font-mono font-bold block uppercase">DGHS Health indicators</span>
                <h3 className="text-base font-bold">Standard Regulation Verification Dashboard</h3>

                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-gray-400">Porichoy API Identity verification bus status</span>
                    <strong className="text-green-400 font-bold">ONLINE (Verified)</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-gray-400">DGHS e-Health standard bus registry version</span>
                    <strong className="text-indigo-400 font-mono text-[11px]">V4.8.2 // FHIR R4</strong>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-gray-400">Encryption Layer Protocol Version</span>
                    <strong className="text-white">TLS 1.3 / AES-256</strong>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-400">Active clinic registries in system nodes</span>
                    <strong className="text-indigo-400 font-mono">8 BD Hospital Partners</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <div className="text-xs text-emerald-400">
                  <strong>DGHS Compliance audits status:</strong> Verified and approved for patient cross-hospital data portability.
                </div>
              </div>
            </div>
          </>
        )}

        {/* ---------------------------------------------------------------------
              BOTTOM SECTION: AUTONOMOUS PHONE INTERACTION SIMULATOR
           --------------------------------------------------------------------- */}
        <section className="col-span-1 md:col-span-12 bg-gradient-to-tr from-[#141417] to-[#1C1C21] rounded-[32px] border border-white/5 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-4 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <PhoneCall className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-widest block">Voice AI Telephony Gateway</span>
              <h3 className="text-lg font-bold">Simulate Autonomous Voice Agent</h3>
              <p className="text-xs text-gray-400 mt-1">
                Simulate Twilio PSTN and Vapi.ai / ElevenLabs natural vocal clinical callbacks (Post-consultation follow-up adherence, appointment confirmations).
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="text-[10px] text-gray-500 uppercase block mb-1">Select Callback Objective Campaign</label>
                <select 
                  className="w-full bg-[#141417] border border-white/10 rounded-xl p-2 text-xs font-semibold text-white outline-none cursor-pointer"
                  value={voiceCallType}
                  onChange={(e) => setVoiceCallType(e.target.value as any)}
                >
                  <option value="APPOINTMENT">Appointment Slot Auto Booking (Twilio routing)</option>
                  <option value="REMINDER">Prior Visit reminders (3 attempts automated logs)</option>
                  <option value="HEALTH_CHECK">Adherence Post-visit Followup health status check</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-gray-500 uppercase block mb-1">Type patient voice reply (Simulator input)</label>
                <input 
                  type="text" 
                  value={voiceUserSpeech}
                  onChange={e => setVoiceUserSpeech(e.target.value)}
                  className="w-full bg-[#141417] border border-white/10 rounded-xl p-2.5 text-xs text-white"
                  placeholder="e.g. Yes, I am taking Napa daily. Or: No, I feel high pain..."
                />
              </div>
            </div>

            <button 
              onClick={triggerSimulatedVoiceDialogue}
              disabled={isSimulatingCall}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 transition-opacity text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer pb-2"
            >
              {isSimulatingCall ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
              <span>Initiate Call Callbacks</span>
            </button>
          </div>

          {/* Call simulator details outputs */}
          <div className="md:col-span-8 bg-[#141417] rounded-2xl p-5 border border-white/10 flex flex-col justify-between h-full min-h-[320px]">
            <div className="space-y-4">
              <span className="text-[10px] text-gray-500 font-mono font-bold block uppercase border-b border-white/5 pb-1">AI Agent Speech output logger</span>

              {voiceOutputSpeech ? (
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase tracking-wide px-2.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded border border-indigo-500/15 leading-none">
                      AI TTS Vocal Synthesizer Output
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">Latency: 380 ms (Deepgram + ElevenLabs)</span>
                  </div>

                  <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                    <p className="text-sm text-gray-200 leading-relaxed italic">
                      "{voiceOutputSpeech}"
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Triggered Outcome Event Status:</span>
                    <strong className="text-xs text-purple-400 uppercase font-mono font-extrabold">{voiceOutputOutcome}</strong>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-gray-500 flex flex-col items-center justify-center space-y-2">
                  <AlertCircle className="w-8 h-8 text-white/5" />
                  <p>Triggers callback scenario simulations to test conversational AI response trees.</p>
                </div>
              )}
            </div>

            {/* Voice Calls historic list logs */}
            <div className="border-t border-white/5 pt-4">
              <span className="text-[10px] text-gray-500 font-mono font-bold block uppercase mb-2">Simulated Interactive Log records</span>
              
              <div className="space-y-2 max-h-[100px] overflow-y-auto pr-2">
                {voiceLogs.length === 0 ? (
                  <div className="text-[10px] text-gray-600 italic">No conversational activities in current session yet.</div>
                ) : (
                  voiceLogs.map((vl, idx) => (
                    <div key={idx} className="text-[10px] leading-relaxed border-b border-white/5 pb-1.5 font-mono">
                      <div className="flex justify-between font-bold text-gray-300">
                        <span>Campaign: {vl.type}</span>
                        <span>{vl.time}</span>
                      </div>
                      <p className="text-gray-500">Patient Said: "{vl.userSaid}"</p>
                      <p className="text-indigo-400">HosPilot Said: "{vl.aiSaid}"</p>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Modern Status Footer */}
      <footer className="h-10 bg-black flex items-center justify-between px-8 border-t border-white/5 text-[10px] text-gray-500 font-mono">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="font-bold text-gray-400">Autonomous Server Status: ONLINE</span>
          </div>
          <span>|</span>
          <span>Security Model: AES-256 with compliance checks</span>
        </div>
        <div>
          v3.5 // Bangladesh Smart Health Initiative 
        </div>
      </footer>

    </div>
  );
}
