import { lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Mic,
  Square,
  RotateCcw,
  Sparkles,
  Volume2,
  AlertCircle,
  MessageCircle,
  History,
  Shuffle,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  FILLER_WORDS,
  SPEAKING_MODES,
  type SpeakingMode,
} from '../data/tools';
import { EXTERNAL_LINKS } from '../data/home';
import { Badge, Button, Card, Chip } from '../components/ui';
import { Safe3DContainer } from '../components/three/Safe3DCanvas';
import { playChime } from '../utils/audio';
import { useToast } from '../context/ToastContext';

const VoiceOrb3D = lazy(() => import('../components/three/VoiceOrb3D'));

type BoothStatus = 'ready' | 'countdown' | 'recording' | 'processing' | 'completed' | 'error';

interface SpeechMetrics {
  fluency: number;
  relevance: number;
  wpm: number;
  fillers: number;
  fillerMatches: string[];
  wordCount: number;
  feedback: string;
}

interface AttemptRecord {
  id: string;
  mode: string;
  topic: string;
  metrics: SpeechMetrics;
  timestamp: string;
}

const ATTEMPTS_KEY = 'interactup_booth_attempts_v1';

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'and', 'a', 'an', 'in', 'to', 'of', 'for', 'why', 'how', 'if', 'you', 'your', 'are', 'be', 'by', 'or', 'vs', 'with', 'that', 'this', 'can', 'had', 'should',
]);

function evaluateSpeech(transcript: string, topic: string, elapsedSec: number, audibleRatio: number): SpeechMetrics {
  const cleaned = transcript.trim();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const safeSec = Math.max(5, elapsedSec);
  const wpm = wordCount > 0 ? Math.round((wordCount / safeSec) * 60) : 0;

  const lower = cleaned.toLowerCase();
  const foundFillers: string[] = [];
  let fillerCount = 0;
  for (const fw of FILLER_WORDS) {
    const regex = new RegExp(`\\b${fw.replace(/\s+/g, '\\s+')}\\b`, 'gi');
    const hits = lower.match(regex);
    if (hits && hits.length > 0) {
      fillerCount += hits.length;
      foundFillers.push(`${fw} (×${hits.length})`);
    }
  }

  // Topic relevance: match topic keywords + substantive vocabulary richness
  const topicKeywords = topic
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  const matchedKeywords = topicKeywords.filter((kw) => lower.includes(kw));
  const uniqueSubstantive = new Set(
    words
      .map((w) => w.toLowerCase().replace(/[^a-z]/g, ''))
      .filter((w) => w.length > 4 && !STOP_WORDS.has(w))
  ).size;

  let relevance = 0;
  if (wordCount === 0) {
    relevance = audibleRatio > 0.25 ? 62 : 20;
  } else {
    const kwScore = topicKeywords.length > 0 ? (matchedKeywords.length / Math.min(4, topicKeywords.length)) * 50 : 35;
    const depthScore = Math.min(45, uniqueSubstantive * 4.5);
    relevance = Math.min(98, Math.max(38, Math.round(kwScore + depthScore + 10)));
  }

  // Fluency score combines pace band (110-160 ideal), low fillers, and audible activity
  let paceScore = 40;
  if (wpm >= 110 && wpm <= 165) paceScore = 95;
  else if (wpm >= 85 && wpm < 110) paceScore = 80;
  else if (wpm > 165 && wpm <= 195) paceScore = 78;
  else if (wpm > 0) paceScore = 62;
  else if (audibleRatio > 0.2) paceScore = 72;

  const fillerPenalty = Math.min(35, fillerCount * 6);
  const fluency = Math.max(25, Math.min(99, Math.round(paceScore - fillerPenalty + (audibleRatio > 0.35 ? 4 : 0))));

  let feedback = '';
  if (wordCount === 0 && audibleRatio < 0.15) {
    feedback =
      'Very low microphone signal detected. Try speaking closer to your mic or use "Simulate Demo Delivery" if testing without a microphone.';
  } else if (fillerCount === 0 && wpm >= 105 && wpm <= 165) {
    feedback =
      'Authoritative pace and zero filler words! Your pacing sits right in the sweet spot for executive & debate clarity.';
  } else if (fillerCount > 2) {
    feedback = `Detected ${fillerCount} filler words (${foundFillers.slice(0, 3).join(', ')}). Replace vocal crutches with a crisp 0.5-second silent pause to command attention.`;
  } else if (wpm < 95 && wordCount > 0) {
    feedback = `Your pace was measured (${wpm} WPM). Try boosting vocal energy slightly and leading with a bold opening hook.`;
  } else {
    feedback = `Solid delivery at ${wpm || '~125'} WPM! Keep anchoring your points back to the core prompt keywords for maximum relevance.`;
  }

  return { fluency, relevance, wpm, fillers: fillerCount, fillerMatches: foundFillers, wordCount, feedback };
}

function RadarChart({ metrics }: { metrics: SpeechMetrics }) {
  // 4 axes: Top (Fluency), Right (Relevance), Bottom (Pace Balance), Left (Clarity / Low Fillers)
  const paceNorm = metrics.wpm === 0 ? 55 : Math.max(30, 100 - Math.abs(135 - metrics.wpm) * 0.7);
  const clarityNorm = Math.max(25, 100 - metrics.fillers * 14);
  const vals = [metrics.fluency, metrics.relevance, Math.round(paceNorm), Math.round(clarityNorm)];
  const labels = ['Fluency', 'Relevance', 'Pace Fit', 'Clarity'];

  const cx = 120;
  const cy = 115;
  const maxR = 76;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const pointAt = (ratio: number, angle: number) => [
    cx + Math.cos(angle) * maxR * ratio,
    cy + Math.sin(angle) * maxR * ratio,
  ];

  const polygonPoints = vals
    .map((v, i) => pointAt(Math.max(0.15, v / 100), angles[i]).join(','))
    .join(' ');

  return (
    <svg viewBox="0 0 240 230" className="w-full max-w-[240px] mx-auto overflow-visible">
      {[0.25, 0.5, 0.75, 1].map((ring) => (
        <polygon
          key={ring}
          points={angles.map((a) => pointAt(ring, a).join(',')).join(' ')}
          fill="none"
          stroke="rgba(148,163,184,0.22)"
          strokeWidth="1"
        />
      ))}
      {angles.map((a, i) => {
        const [x, y] = pointAt(1, a);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(148,163,184,0.25)" strokeWidth="1" />;
      })}
      <polygon points={polygonPoints} fill="rgba(34,211,238,0.25)" stroke="#22d3ee" strokeWidth="2.5" />
      {vals.map((v, i) => {
        const [px, py] = pointAt(Math.max(0.15, v / 100), angles[i]);
        const [lx, ly] = pointAt(1.24, angles[i]);
        return (
          <g key={i}>
            <circle cx={px} cy={py} r="4" fill="#8b5cf6" stroke="#fff" strokeWidth="1.5" />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-[var(--text-secondary)] text-[10px] font-bold"
            >
              {labels[i]} ({v})
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SpeakBoothPage() {
  const { showToast } = useToast();
  const [modeId, setModeId] = useState<SpeakingMode>('impromptu');
  const activeMode = useMemo(() => SPEAKING_MODES.find((m) => m.id === modeId) || SPEAKING_MODES[0], [modeId]);

  const [topic, setTopic] = useState<string>(SPEAKING_MODES[0].topics[0]);
  const [status, setStatus] = useState<BoothStatus>('ready');
  const [countdown, setCountdown] = useState(3);
  const [secondsLeft, setSecondsLeft] = useState(SPEAKING_MODES[0].durationSec);
  const audioLevelRef = useRef(0);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<SpeechMetrics | null>(null);
  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ATTEMPTS_KEY);
      return raw ? (JSON.parse(raw) as AttemptRecord[]) : [];
    } catch {
      return [];
    }
  });

  const speechSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audibleFramesRef = useRef({ audible: 0, total: 0 });
  const transcriptRef = useRef('');
  const startTimeRef = useRef<number>(0);

  const pickNewTopic = useCallback(
    (forMode = activeMode) => {
      const others = forMode.topics.filter((t) => t !== topic);
      const next = others[Math.floor(Math.random() * others.length)] || forMode.topics[0];
      setTopic(next);
    },
    [activeMode, topic]
  );

  const handleModeChange = (nextModeId: SpeakingMode) => {
    if (status === 'recording' || status === 'countdown') return;
    setModeId(nextModeId);
    const m = SPEAKING_MODES.find((x) => x.id === nextModeId) || SPEAKING_MODES[0];
    setSecondsLeft(m.durationSec);
    setTopic(m.topics[0]);
    setStatus('ready');
    setMetrics(null);
  };

  const cleanupMedia = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    audioLevelRef.current = 0;
  }, []);

  useEffect(() => () => cleanupMedia(), [cleanupMedia]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw flat resting wave when idle so we don't burn CPU at 60fps
    if (status !== 'recording' && status !== 'countdown') {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.45)';
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = h / 2 + Math.sin(x * 0.04) * 5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      return;
    }

    let active = true;
    const drawWaveform = () => {
      if (!active) return;
      const analyser = analyserRef.current;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (analyser) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteTimeDomainData(data);

        let sumSq = 0;
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#22d3ee';
        ctx.beginPath();
        const slice = w / data.length;
        for (let i = 0; i < data.length; i++) {
          const norm = (data[i] - 128) / 128;
          sumSq += norm * norm;
          const y = ((data[i] / 128) * h) / 2;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * slice, y);
        }
        ctx.stroke();

        const rms = Math.sqrt(sumSq / data.length);
        audibleFramesRef.current.total += 1;
        if (rms > 0.03) audibleFramesRef.current.audible += 1;
        audioLevelRef.current = Math.min(1, rms * 5.2);
      }
      rafRef.current = requestAnimationFrame(drawWaveform);
    };

    rafRef.current = requestAnimationFrame(drawWaveform);
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [status]);

  const finishSession = useCallback(
    (overrideTranscript?: string) => {
      const elapsed = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000) || activeMode.durationSec - secondsLeft);
      const { audible, total } = audibleFramesRef.current;
      const audibleRatio = total > 0 ? audible / total : 0.4;
      const finalText = (overrideTranscript ?? transcriptRef.current).trim();
      cleanupMedia();

      const computed = evaluateSpeech(finalText, topic, elapsed, audibleRatio);
      setMetrics(computed);
      setStatus('completed');
      playChime([440, 554.37, 659.25, 880], 0.16);

      const record: AttemptRecord = {
        id: `${Date.now()}`,
        mode: activeMode.label,
        topic,
        metrics: computed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setAttempts((prev) => {
        const next = [record, ...prev].slice(0, 6);
        try {
          localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [activeMode, cleanupMedia, secondsLeft, topic]
  );

  // Countdown -> Recording timer effect
  useEffect(() => {
    if (status === 'countdown') {
      const id = window.setTimeout(() => {
        if (countdown <= 1) {
          startTimeRef.current = Date.now();
          setCountdown(0);
          setStatus('recording');
        } else {
          setCountdown((c) => c - 1);
        }
      }, 850);
      return () => window.clearTimeout(id);
    }

    if (status === 'recording') {
      const id = window.setTimeout(() => {
        if (secondsLeft <= 1) {
          setSecondsLeft(0);
          finishSession();
        } else {
          setSecondsLeft((s) => s - 1);
        }
      }, 1000);
      return () => window.clearTimeout(id);
    }
  }, [status, countdown, secondsLeft, finishSession]);

  const startChallenge = async () => {
    setMicError(null);
    setMetrics(null);
    setTranscript('');
    setInterimText('');
    transcriptRef.current = '';
    audibleFramesRef.current = { audible: 0, total: 0 };
    setSecondsLeft(activeMode.durationSec);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      // Setup Web Speech API if supported
      const w = window as unknown as {
        SpeechRecognition?: new () => {
          continuous: boolean;
          interimResults: boolean;
          lang: string;
          onresult: (ev: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void;
          onerror: () => void;
          start: () => void;
          stop: () => void;
        };
        webkitSpeechRecognition?: new () => {
          continuous: boolean;
          interimResults: boolean;
          lang: string;
          onresult: (ev: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void;
          onerror: () => void;
          start: () => void;
          stop: () => void;
        };
      };
      const RecogCtor = w.SpeechRecognition || w.webkitSpeechRecognition;
      if (RecogCtor) {
        const recog = new RecogCtor();
        recog.continuous = true;
        recog.interimResults = true;
        recog.lang = 'en-IN';
        recog.onresult = (event) => {
          let finalAdd = '';
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) finalAdd += res[0].transcript + ' ';
            else interim += res[0].transcript;
          }
          if (finalAdd) {
            transcriptRef.current = (transcriptRef.current + ' ' + finalAdd).trim();
            setTranscript(transcriptRef.current);
          }
          setInterimText(interim);
        };
        recog.onerror = () => {};
        recog.start();
        recognitionRef.current = recog;
      }

      setCountdown(3);
      setStatus('countdown');
    } catch {
      setStatus('error');
      setMicError(
        'Microphone permission was denied or no microphone was found. You can allow mic access in browser settings or click "Simulate Demo Delivery" below to test the diagnostic scorecard.'
      );
    }
  };

  const runDemoDelivery = () => {
    setMicError(null);
    const demoSpeech = `In today's fast moving world, ${topic.toLowerCase()} is a defining question for students and builders. When you step onto a stage with structured clarity instead of hesitation, you inspire teams to collaborate, solve real problems, and build lasting confidence.`;
    setTranscript(demoSpeech);
    transcriptRef.current = demoSpeech;
    startTimeRef.current = Date.now() - 24000;
    audibleFramesRef.current = { audible: 42, total: 50 };
    finishSession(demoSpeech);
    showToast('Demo Delivery Analyzed', 'Generated diagnostic scorecard from simulated 24s speech.', 'info');
  };

  const resetBooth = () => {
    cleanupMedia();
    setStatus('ready');
    setSecondsLeft(activeMode.durationSec);
    setMetrics(null);
    setTranscript('');
    setInterimText('');
    setMicError(null);
  };

  const shareWhatsAppUrl = metrics
    ? `https://wa.me/?text=${encodeURIComponent(
        `I just scored ${metrics.fluency}% Fluency and ${metrics.relevance}% Topic Relevance at ${metrics.wpm} WPM in the InteractUp 30-Second Speaker Booth! Try it free at https://interactup.in`
      )}`
    : EXTERNAL_LINKS.whatsappCommunity;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <Badge tone="rose">Stage Anxiety Annihilator</Badge>
          <h1 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)]">
            THE 30-SECOND SPEAKER BOOTH
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Ditch the speech jitters. Pick a speaking mode, speak into the reactive 3D Voice Orb, and get an instant 4-metric diagnostic radar scorecard. Audio stays private in your browser.
          </p>
        </div>

        {/* 4 Mode Tabs */}
        <div className="flex flex-wrap gap-2">
          {SPEAKING_MODES.map((m) => (
            <Chip key={m.id} active={modeId === m.id} onClick={() => handleModeChange(m.id)}>
              {m.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Reactive 3D Voice Orb & Prompt Stage */}
        <Card className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  status === 'recording'
                    ? 'bg-rose-500 animate-ping'
                    : status === 'countdown'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-emerald-400'
                }`}
              />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {status === 'ready' && `Microphone Ready • ${activeMode.label}`}
                {status === 'countdown' && `Starting in ${countdown}...`}
                {status === 'recording' && 'Live Recording — Speak Confidently!'}
                {status === 'processing' && 'Analyzing speech metrics...'}
                {status === 'completed' && 'Speech Completed & Analyzed'}
                {status === 'error' && 'Microphone Unavailable — Try Demo Mode'}
              </span>
            </div>

            <div className="px-3.5 py-1.5 rounded-xl bg-[#0d0d0d] border-[1.5px] border-[var(--ink-border)] font-display font-black text-xl text-[#f6d400] shadow-[2px_2px_0px_var(--ink-shadow)]">
              {status === 'countdown' ? `${countdown}s` : `${secondsLeft}s`}
            </div>
          </div>

          {/* 3D Voice Orb */}
          <div className="relative rounded-3xl bg-slate-950/75 border border-white/10 overflow-hidden">
            <Safe3DContainer
              fallback={
                <div className="h-[250px] flex flex-col items-center justify-center gap-2">
                  <Volume2 className="w-14 h-14 text-cyan-400 animate-pulse" />
                  <p className="text-xs text-slate-300">Reactive Audio Monitor</p>
                </div>
              }
            >
              <VoiceOrb3D audioLevelRef={audioLevelRef} status={status} />
            </Safe3DContainer>

            {status === 'countdown' && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs pointer-events-none">
                <span className="text-7xl font-black font-display text-amber-400 drop-shadow-lg">{countdown}</span>
              </div>
            )}

            {/* 2D Acoustic Waveform Bar */}
            <div className="px-4 pb-3">
              <canvas ref={canvasRef} width={540} height={48} className="w-full h-12 rounded-xl bg-slate-900/80" />
            </div>
          </div>

          {/* Impromptu Topic Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-violet-400">
                Your {activeMode.label} Prompt
              </span>
              <button
                type="button"
                disabled={status === 'recording' || status === 'countdown'}
                onClick={() => pickNewTopic()}
                className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:underline disabled:opacity-40 cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> New Topic
              </button>
            </div>
            <p className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]">{topic}</p>
            <p className="text-xs text-[var(--text-muted)]">{activeMode.tagline}</p>
          </div>

          {/* Live Transcription Stream */}
          <div className="p-4 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                🎙️ Live Speech Transcription
              </span>
              {!speechSupported && (
                <span className="text-[10px] text-amber-400 font-semibold">
                  Live STT works best on Chrome/Edge — acoustic tracking active
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--text-secondary)] min-h-[44px] leading-relaxed">
              {transcript || interimText ? (
                <>
                  <span>{transcript} </span>
                  <span className="text-cyan-400 opacity-80">{interimText}</span>
                </>
              ) : (
                <span className="text-[var(--text-muted)]">
                  Click &ldquo;Start Challenge&rdquo; and begin speaking—your words appear live here.
                </span>
              )}
            </p>
          </div>

          {micError && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/35 flex items-start gap-2.5 text-xs text-amber-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{micError}</span>
            </div>
          )}

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-600/25 flex items-start gap-2 text-xs text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Browser-Only Privacy:</strong> Audio is analyzed locally for pace and filler words. Recordings are never uploaded to InteractUp servers. Speech scores are heuristic browser diagnostics.
            </span>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {status === 'ready' || status === 'completed' || status === 'error' ? (
              <Button size="lg" onClick={startChallenge}>
                <Mic className="w-4 h-4" /> Start {activeMode.durationSec}s Challenge
              </Button>
            ) : (
              <Button size="lg" variant="neon" onClick={() => finishSession()}>
                <Square className="w-4 h-4" /> Finish &amp; Analyze Now
              </Button>
            )}

            <Button variant="outline" size="lg" onClick={runDemoDelivery}>
              <Play className="w-4 h-4 text-emerald-400" /> Simulate Demo Delivery
            </Button>

            {status !== 'ready' && (
              <Button variant="ghost" size="lg" onClick={resetBooth}>
                <RotateCcw className="w-4 h-4" /> Reset
              </Button>
            )}
          </div>
        </Card>

        {/* Right: 4-Metric Diagnostic Radar & Attempt History */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <Badge tone="emerald">Up-Skilling Diagnostic</Badge>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)] mt-1.5">
                  4-Metric Radar Scorecard
                </h2>
              </div>
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>

            {metrics ? (
              <div className="space-y-5">
                <RadarChart metrics={metrics} />

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    <p className="text-[11px] text-[var(--text-muted)] font-semibold">Fluency Score</p>
                    <p className="text-2xl font-black text-cyan-400 mt-0.5">{metrics.fluency}%</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    <p className="text-[11px] text-[var(--text-muted)] font-semibold">Topic Relevance</p>
                    <p className="text-2xl font-black text-violet-400 mt-0.5">{metrics.relevance}%</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    <p className="text-[11px] text-[var(--text-muted)] font-semibold">Pace (WPM)</p>
                    <p className="text-2xl font-black text-emerald-400 mt-0.5">{metrics.wpm || '--'}</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    <p className="text-[11px] text-[var(--text-muted)] font-semibold">Filler Words</p>
                    <p className="text-2xl font-black text-amber-400 mt-0.5">{metrics.fillers}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-violet-500/10 border border-violet-500/25 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)] block mb-1">Coach Diagnostic:</strong>
                  {metrics.feedback}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Button variant="secondary" size="sm" href={shareWhatsAppUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4" /> Share on WhatsApp
                  </Button>
                  <Button variant="outline" size="sm" onClick={resetBooth}>
                    <RotateCcw className="w-4 h-4" /> Try Another Round
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[var(--bg-subtle)] flex items-center justify-center">
                  <Mic className="w-7 h-7 text-violet-400" />
                </div>
                <p className="text-sm font-bold text-[var(--text-primary)]">Ready to evaluate your impromptu delivery</p>
                <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
                  Speak for up to {activeMode.durationSec}s (or run Demo Delivery) to unlock your radar scorecard across Fluency, Topic Relevance, Pace, and Filler Words.
                </p>
              </div>
            )}
          </Card>

          {/* Attempt History */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-2">
                <History className="w-4 h-4 text-cyan-400" /> Recent Attempts
              </h3>
              {attempts.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setAttempts([]);
                    localStorage.removeItem(ATTEMPTS_KEY);
                  }}
                  className="text-[11px] text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {attempts.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No completed rounds yet in this browser.</p>
            ) : (
              <div className="space-y-2">
                {attempts.map((a) => (
                  <div
                    key={a.id}
                    className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[var(--text-primary)] truncate">{a.topic}</p>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        {a.mode} • {a.timestamp}
                      </p>
                    </div>
                    <Badge tone="cyan">{a.metrics.fluency}% Fluency</Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
