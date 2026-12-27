import React from 'react';
import { IllustrationSvgId } from '@/types/sda';

export function FreeBankIllustration({
  imageId,
  topicId,
}: {
  imageId?: IllustrationSvgId;
  topicId?: string;
}) {
  if (imageId === 'no-credit-photo') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-slate-200 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 flex items-center justify-center -rotate-12 text-3xl font-black text-rose-700 tracking-widest select-none">
          © COPYRIGHT · SIN PERMISO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Imagen con derechos sin autoría
        </span>
        <p className="relative z-10 text-xs text-slate-600 mt-2">
          Recuerda: nunca uses imágenes sin licencia libre ni cita de autoría.
        </p>
      </div>
    );
  }

  if (imageId === 'civic-aggressive-note') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          TONO AGRESIVO · SIN REVISAR
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Revisión ética pendiente
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: el tono agresivo cierra puertas. Transforma el enfado en argumentos asertivos.
        </p>
      </div>
    );
  }

  if (imageId === 'g3-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🌟</span>
          <div className="space-y-1 text-sm text-amber-950">
            <p className="font-bold uppercase tracking-wide text-amber-800">
              Year 3 ICT Check · Charter, Privacy &amp; Scratch
            </p>
            <p>
              Close Privacy Doors on PII, use kind Emoji Power, verify sources, and reset your Scratch sprites on Green Flag!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (imageId?.startsWith('g3-')) {
    const isScratch = ['g3-dat', 'g3-cht', 'g3-art', 'g3-cod', 'g3-pl', 'g3-an'].includes(imageId);
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-2 shadow-sm"
          role="img"
          aria-label="Year 3 ICT illustration"
        >
          <rect x="18" y="22" width="90" height="76" rx="12" fill={isScratch ? '#ECFDF5' : '#E0F2FE'} stroke={isScratch ? '#059669' : '#0284C7'} strokeWidth="2" />
          <text x="63" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={isScratch ? '#065F46' : '#0369A1'}>
            {isScratch ? 'SCRATCH 3' : 'YEAR 3 ICT'}
          </text>
          <text x="63" y="72" textAnchor="middle" fontSize="9.5" fill="#334155">
            {isScratch ? 'Data & Art' : 'Charter & Care'}
          </text>
          <circle cx="160" cy="60" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="160" y="65" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#92400E">
            {isScratch ? '🎨' : '🚪'}
          </text>
          <rect x="212" y="22" width="90" height="76" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="257" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#312E81">
            {isScratch ? 'TIMING & CLICK' : '3 RINGS & KIND'}
          </text>
          <text x="257" y="72" textAnchor="middle" fontSize="9.5" fill="#4338CA">
            {isScratch ? 'Green Flag' : 'Safe Online'}
          </text>
        </svg>
      </div>
    );
  }

  if (imageId === 'g4-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🧭</span>
          <div className="space-y-1 text-sm text-amber-950">
            <p className="font-bold uppercase tracking-wide text-amber-800">
              Year 4 ICT Check · Pause, Verify &amp; Debug
            </p>
            <p>
              Protect PII, verify sources with S.I.F.T., slice ads with P.I.E., and test your Scratch Green Flag resets twice!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (imageId?.startsWith('g4-')) {
    const isScratch = ['g4-spr', 'g4-ani', 'g4-fbk', 'g4-mov', 'g4-var', 'g4-dbg', 'g4-stat', 'g4-cond', 'g4-bal'].includes(imageId);
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-2 shadow-sm"
          role="img"
          aria-label="Year 4 ICT illustration"
        >
          <rect x="18" y="22" width="90" height="76" rx="12" fill={isScratch ? '#ECFDF5' : '#E0F2FE'} stroke={isScratch ? '#059669' : '#0284C7'} strokeWidth="2" />
          <text x="63" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={isScratch ? '#065F46' : '#0369A1'}>
            {isScratch ? 'SCRATCH 4' : 'YEAR 4 ICT'}
          </text>
          <text x="63" y="72" textAnchor="middle" fontSize="9.5" fill="#334155">
            {isScratch ? 'Loops & Vars' : 'Safe & Kind'}
          </text>
          <circle cx="160" cy="60" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="160" y="65" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#92400E">
            {isScratch ? '⚡' : '🛡️'}
          </text>
          <rect x="212" y="22" width="90" height="76" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="257" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#312E81">
            {isScratch ? 'DEBUG & 3D' : 'CHECK & SHARE'}
          </text>
          <text x="257" y="72" textAnchor="middle" fontSize="9.5" fill="#4338CA">
            {isScratch ? 'if / else' : 'SIFT · PIE'}
          </text>
        </svg>
      </div>
    );
  }

  if (imageId === 'maker-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-teal-300 bg-teal-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🤖</span>
          <div className="space-y-1 text-sm text-teal-950">
            <p className="font-bold uppercase tracking-wide text-teal-800">
              Maker Check · Sensors, Tolerance &amp; Kit Care
            </p>
            <p>
              Check solid blue Bluetooth, start motors at Power 4–6 with <code className="rounded bg-teal-100 px-1">Wait Until</code>, and verify Z=0 + <code className="rounded bg-teal-100 px-1">Ctrl+G</code> in Tinkercad!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'maker-wedo' ||
    imageId === 'maker-sensors' ||
    imageId === 'maker-3d'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-white to-sky-50 p-2 shadow-sm"
          role="img"
          aria-label="LEGO WeDo 2.0 robot and Tinkercad 3D part illustration"
        >
          <rect x="18" y="24" width="84" height="72" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          <circle cx="44" cy="48" r="8" fill="#0EA5E9" />
          <circle cx="76" cy="48" r="8" fill="#0EA5E9" />
          <rect x="34" y="68" width="52" height="14" rx="5" fill="#14B8A6" />
          <text x="60" y="78" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#FFFFFF">WeDo 2.0</text>
          <path d="M114 60 L146 60" stroke="#0D9488" strokeWidth="3" strokeDasharray="4 3" />
          <rect x="154" y="26" width="66" height="68" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="187" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369A1">Wait Until</text>
          <text x="187" y="70" textAnchor="middle" fontSize="9" fill="#0284C7">Motion/Tilt</text>
          <rect x="234" y="26" width="68" height="68" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="268" y="54" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#312E81">3D .STL</text>
          <text x="268" y="70" textAnchor="middle" fontSize="9" fill="#4338CA">Z=0 · Ctrl+G</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'port-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🛡️</span>
          <div className="space-y-1 text-sm text-rose-950">
            <p className="font-bold uppercase tracking-wide text-rose-800">
              Pre-Launch Audit · Privacy, Credits &amp; Shared Links
            </p>
            <p>
              Remove any personal info (surname, email, address) from screenshots, complete <code className="rounded bg-rose-100 px-1">Notes &amp; Credits</code>, and verify Scratch projects are Shared!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'port-curate' ||
    imageId === 'port-audit' ||
    imageId === 'port-stage'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-2 shadow-sm"
          role="img"
          aria-label="Year 5 Digital Portfolio and Showcase illustration"
        >
          <rect x="16" y="20" width="84" height="80" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="58" y="42" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0369A1">CURATE</text>
          <text x="58" y="58" textAnchor="middle" fontSize="8.5" fill="#0C4A6E">ICT-1..10</text>
          <text x="58" y="74" textAnchor="middle" fontSize="8.5" fill="#0C4A6E">Bug Story</text>
          <rect x="116" y="20" width="88" height="80" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="160" y="42" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065F46">AUDIT</text>
          <text x="160" y="58" textAnchor="middle" fontSize="8.5" fill="#047857">Zero PII</text>
          <text x="160" y="74" textAnchor="middle" fontSize="8.5" fill="#047857">Full Credits</text>
          <rect x="220" y="20" width="84" height="80" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="262" y="42" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400E">PITCH 90s</text>
          <text x="262" y="58" textAnchor="middle" fontSize="8.5" fill="#78350F">Hook + Demo</text>
          <text x="262" y="74" textAnchor="middle" fontSize="8.5" fill="#78350F">Year 6 Ready</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'mystery-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-indigo-300 bg-indigo-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🕵️</span>
          <div className="space-y-1 text-sm text-indigo-950">
            <p className="font-bold uppercase tracking-wide text-indigo-800">
              Mystery Debug · Check Broadcasts &amp; Replay Reset
            </p>
            <p>
              Verify every <code className="rounded bg-indigo-100 px-1">broadcast</code> name matches letter-for-letter and click the Green Flag twice to test your reset!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'mystery-map' ||
    imageId === 'mystery-broadcast' ||
    imageId === 'mystery-3d'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-2 shadow-sm"
          role="img"
          aria-label="Branching mystery story and Scratch broadcast illustration"
        >
          <rect x="16" y="42" width="70" height="36" rx="10" fill="#6366F1" />
          <text x="51" y="64" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">CLUE HUNT</text>
          <line x1="86" y1="54" x2="124" y2="34" stroke="#6366F1" strokeWidth="2.5" />
          <line x1="86" y1="66" x2="124" y2="86" stroke="#6366F1" strokeWidth="2.5" />
          <rect x="124" y="18" width="84" height="32" rx="8" fill="#10B981" />
          <text x="166" y="38" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">if WIN</text>
          <rect x="124" y="70" width="84" height="32" rx="8" fill="#F59E0B" />
          <text x="166" y="90" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">else TWIST</text>
          <circle cx="262" cy="54" r="22" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="278" y1="70" x2="294" y2="86" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
          <text x="262" y="58" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#312E81">3D</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'odds-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🎲</span>
          <div className="space-y-1 text-sm text-amber-950">
            <p className="font-bold uppercase tracking-wide text-amber-800">
              Odds Check · Lists, Randomness &amp; Reset
            </p>
            <p>
              Use <code className="rounded bg-amber-100 px-1">length of [answers]</code>, run <code className="rounded bg-amber-100 px-1">delete all</code> on Green Flag, and test 20+ trials before judging fairness!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'odds-scale' ||
    imageId === 'odds-list' ||
    imageId === 'odds-spinner'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-2 shadow-sm"
          role="img"
          aria-label="Probability scale, Scratch list, and LEGO spinner illustration"
        >
          <rect x="16" y="20" width="92" height="80" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="62" y="38" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#92400E">LIST: answers</text>
          <rect x="26" y="46" width="72" height="14" rx="4" fill="#FDE68A" />
          <text x="62" y="56" textAnchor="middle" fontSize="9" fill="#78350F">1: Yes!</text>
          <rect x="26" y="64" width="72" height="14" rx="4" fill="#FDE68A" />
          <text x="62" y="74" textAnchor="middle" fontSize="9" fill="#78350F">2: No!</text>
          <rect x="26" y="82" width="72" height="12" rx="4" fill="#FCD34D" />
          <text x="62" y="91" textAnchor="middle" fontSize="8" fill="#78350F">pick random 1..n</text>
          <circle cx="170" cy="60" r="30" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M170 60 L170 30 A30 30 0 0 1 200 60 Z" fill="#10B981" />
          <line x1="170" y1="60" x2="188" y2="42" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <rect x="220" y="24" width="84" height="72" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="262" y="48" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065F46">20 TRIALS</text>
          <text x="262" y="66" textAnchor="middle" fontSize="10" fill="#047857">yesCount +</text>
          <text x="262" y="82" textAnchor="middle" fontSize="10" fill="#047857">LEGO Spinner</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'media-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">📣</span>
          <div className="space-y-1 text-sm text-amber-950">
            <p className="font-bold uppercase tracking-wide text-amber-800">
              Media Check · Check Before You Share
            </p>
            <p>
              Is it a hidden ad, a sensational headline, or a remix without credit? Pause, verify the source, and give proper attribution!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'media-ads' ||
    imageId === 'media-remix' ||
    imageId === 'media-headline'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-amber-50 p-2 shadow-sm"
          role="img"
          aria-label="Media literacy illustration"
        >
          <rect x="18" y="18" width="90" height="84" rx="12" fill="#E0E7FF" stroke="#6366F1" strokeWidth="2" />
          <text x="63" y="48" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#312E81">AD / NEWS</text>
          <rect x="30" y="58" width="66" height="10" rx="4" fill="#A5B4FC" />
          <rect x="30" y="74" width="46" height="10" rx="4" fill="#C7D2FE" />
          <circle cx="160" cy="60" r="26" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="160" y="65" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#B45309">?</text>
          <rect x="212" y="18" width="90" height="84" rx="12" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
          <text x="257" y="48" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#065F46">REMIX &amp; CC</text>
          <rect x="224" y="58" width="66" height="10" rx="4" fill="#6EE7B7" />
          <text x="257" y="84" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#047857">Credit Author</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'tour-alert') {
    return (
      <div className="my-2 overflow-hidden rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden="true">🧭</span>
          <div className="space-y-1 text-sm text-emerald-950">
            <p className="font-bold uppercase tracking-wide text-emerald-800">
              Tour Debug · Check Your Scratch Logic
            </p>
            <p>
              Trace each block step by step: check your <code className="rounded bg-emerald-100 px-1">ask [...] and wait</code>, <code className="rounded bg-emerald-100 px-1">if / else</code> branch, and <code className="rounded bg-emerald-100 px-1">score</code> variable!
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (
    imageId === 'tour-facts' ||
    imageId === 'tour-blocks' ||
    imageId === 'tour-3d'
  ) {
    return (
      <div className="my-2 flex justify-center">
        <svg
          viewBox="0 0 320 120"
          className="h-28 w-full max-w-sm rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-2 shadow-sm"
          role="img"
          aria-label="Interactive tour and Scratch coding illustration"
        >
          <rect x="16" y="20" width="88" height="24" rx="8" fill="#F59E0B" />
          <text x="60" y="36" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">when clicked</text>
          <rect x="16" y="48" width="104" height="24" rx="8" fill="#0EA5E9" />
          <text x="68" y="64" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">ask &amp; wait</text>
          <rect x="16" y="76" width="96" height="24" rx="8" fill="#10B981" />
          <text x="64" y="92" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">if / else +1</text>
          <circle cx="176" cy="54" r="24" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M176 34 C166 34 160 42 160 50 C160 62 176 74 176 74 C176 74 192 62 192 50 C192 42 186 34 176 34 Z" fill="#EF4444" />
          <circle cx="176" cy="49" r="5" fill="#FFFFFF" />
          <rect x="220" y="22" width="84" height="76" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="262" y="50" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#065F46">TOUR GUIDE</text>
          <text x="262" y="68" textAnchor="middle" fontSize="10" fill="#047857">Facts + 3D</text>
          <text x="262" y="84" textAnchor="middle" fontSize="10" fill="#047857">Souvenir</text>
        </svg>
      </div>
    );
  }

  if (imageId === 'privacy-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          ALLOW ALL · 123456 · CLICKBAIT
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Privacy &amp; Anti-Trap Alert
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Pause 5 seconds! Check sender URLs, reject extra permissions, use strong passphrases, and never take the bait.
        </p>
      </div>
    );
  }

  const isPrivacyTopic =
    topicId === 'privacy-passwords' ||
    topicId === 'privacy-risks' ||
    topicId === 'privacy-phishing' ||
    imageId === 'privacy-shield' ||
    imageId === 'privacy-radar' ||
    imageId === 'privacy-bait';

  if (isPrivacyTopic) {
    const mode =
      imageId === 'privacy-radar'
        ? 'radar'
        : imageId === 'privacy-bait'
        ? 'bait'
        : 'shield';

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 via-parchment-50 to-sky-50"
        role="img"
        aria-label="ICT-4 Privacy & Safety Illustration"
      >
        <rect x="20" y="16" width="360" height="148" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
        <rect x="20" y="16" width="360" height="26" rx="12" fill="#CCFBF1" />
        <text x="200" y="33" fontSize="9" fontWeight="800" textAnchor="middle" fill="#115E59">
          {mode === 'radar'
            ? 'ONLINE RISK RADAR · FREEZE & ASK CALMLY'
            : mode === 'bait'
            ? "DON'T TAKE THE BAIT · PHISHING & CLICKBAIT CHECKLIST ✓"
            : 'PRIVACY SHIELD · PERMISSIONS & PASSPHRASES ✓'}
        </text>
        <rect x="38" y="54" width="102" height="96" rx="10" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.5" />
        <circle cx="89" cy="92" r="24" fill="#0D9488" />
        <text x="89" y="97" fontSize="14" fontWeight="800" textAnchor="middle" fill="#FFFFFF">
          {mode === 'radar' ? '📡' : mode === 'bait' ? '🪝' : '🔐'}
        </text>
        <text x="89" y="134" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#115E59">
          {mode === 'radar' ? 'NO-BLAME PACT' : mode === 'bait' ? '5-SEC PAUSE' : '2-STEP SAFE'}
        </text>
        <rect x="154" y="54" width="208" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="166" y="74" fontSize="8" fontWeight="800" fill="#0F766E">
          {mode === 'radar' ? 'FAMILY SAFETY PLAN:' : mode === 'bait' ? 'CHECK BEFORE CLICKING:' : 'PRIVACY CONTROLS:'}
        </text>
        <text x="166" y="93" fontSize="8" fill="#334155">
          {mode === 'radar' ? '1. Freeze—do not click pop-ups' : mode === 'bait' ? '1. Weird URL? (g00gle-xyz)' : '• Reject extra cookies'}
        </text>
        <text x="166" y="111" fontSize="8" fill="#334155">
          {mode === 'radar' ? '2. Close tab or screenshot' : mode === 'bait' ? '2. Fake urgency or FREE prize?' : '• Location: While Using'}
        </text>
        <text x="166" y="129" fontSize="8" fill="#334155">
          {mode === 'radar' ? '3. Tell parent/teacher calmly' : mode === 'bait' ? '3. ALL-CAPS clickbait? Skip!' : '• 3-word passphrase + symbol'}
        </text>
      </svg>
    );
  }

  if (imageId === 'rel-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          PASSIVE · AGGRESSIVE · UNSAFE
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Boundary &amp; Communication Alert
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Avoid giving in passively or attacking aggressively. Use the 3-part assertive formula: Clear No + I-statement + Calm exit!
        </p>
      </div>
    );
  }

  const isRelTopic =
    topicId === 'rel-peer-pressure' ||
    topicId === 'rel-chat-boundary' ||
    topicId === 'rel-online-friend' ||
    imageId === 'rel-balance' ||
    imageId === 'rel-script' ||
    imageId === 'rel-safe';

  if (isRelTopic) {
    const mode =
      imageId === 'rel-balance'
        ? 'balance'
        : imageId === 'rel-safe'
        ? 'safe'
        : 'script';

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-50 to-indigo-50"
        role="img"
        aria-label="ICT-5 Relationships & Assertive Communication Illustration"
      >
        <rect x="20" y="16" width="360" height="148" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <rect x="20" y="16" width="360" height="26" rx="12" fill="#FEF3C7" />
        <text x="200" y="33" fontSize="9" fontWeight="800" textAnchor="middle" fill="#92400E">
          {mode === 'balance'
            ? 'REAL FRIENDS VS. FOLLOWERS · HEALTHY BALANCE'
            : mode === 'safe'
            ? 'SAFE ONLINE FRIENDSHIPS & CALM RESOLUTION ✓'
            : 'ASSERTIVE ROLE-PLAY SCRIPT · FIRM + KIND ✓'}
        </text>
        <rect x="38" y="54" width="102" height="96" rx="10" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.5" />
        <circle cx="89" cy="92" r="24" fill="#D97706" />
        <text x="89" y="97" fontSize="14" fontWeight="800" textAnchor="middle" fill="#FFFFFF">
          {mode === 'balance' ? '⚖️' : mode === 'safe' ? '🛡️' : '💬'}
        </text>
        <text x="89" y="134" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#92400E">
          {mode === 'balance' ? 'REAL TRUST' : mode === 'safe' ? 'NO SECRETS' : 'I-STATEMENT'}
        </text>
        <rect x="154" y="54" width="208" height="96" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        <text x="166" y="74" fontSize="8" fontWeight="800" fill="#B45309">
          {mode === 'balance' ? 'FRIENDSHIP VALUES:' : mode === 'safe' ? 'SAFETY BOUNDARIES:' : '3-PART ASSERTIVE SCRIPT:'}
        </text>
        <text x="166" y="93" fontSize="8" fill="#334155">
          {mode === 'balance' ? '• Trust & listening > Likes' : mode === 'safe' ? '• Game topics only (no school)' : '1. Clear "No thanks"'}
        </text>
        <text x="166" y="111" fontSize="8" fill="#334155">
          {mode === 'balance' ? '• Phones away when together' : mode === 'safe' ? '• Never meet alone' : '2. "I feel uncomfortable..."'}
        </text>
        <text x="166" y="129" fontSize="8" fill="#334155">
          {mode === 'balance' ? '• Respect every "No"' : mode === 'safe' ? '• Solve 1-on-1 or block+tell' : '3. Calm alternative or exit'}
        </text>
      </svg>
    );
  }

  if (imageId === 'identity-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          OVERSHARING · NO CONSENT · PUBLIC
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Digital Footprint Alert
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Remember: check consent, hide school/street details, and think of your Invisible Audience before posting!
        </p>
      </div>
    );
  }

  const isIdentityTopic =
    topicId === 'identity-projects' ||
    topicId === 'identity-photos' ||
    topicId === 'identity-chats' ||
    imageId === 'identity-footprint' ||
    imageId === 'identity-diverse' ||
    imageId === 'identity-audience';

  if (isIdentityTopic) {
    const mode =
      imageId === 'identity-diverse'
        ? 'diverse'
        : imageId === 'identity-audience'
        ? 'audience'
        : 'footprint';

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-50 to-amber-50"
        role="img"
        aria-label="ICT-2 Digital Footprint & Identity Illustration"
      >
        <rect x="20" y="16" width="360" height="148" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
        <rect x="20" y="16" width="360" height="26" rx="12" fill="#E0E7FF" />
        <text x="200" y="33" fontSize="9" fontWeight="800" textAnchor="middle" fill="#3730A3">
          {mode === 'diverse'
            ? 'BREAKING STEREOTYPES · AUTHENTIC IDENTITY'
            : mode === 'audience'
            ? 'INVISIBLE AUDIENCE MAP · CONSENT & PRIVACY'
            : 'MY DIGITAL FOOTPRINT · SHARE VS. KEEP PRIVATE ✓'}
        </text>
        {/* Left badge */}
        <circle cx="88" cy="100" r="38" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
        <circle cx="88" cy="92" r="14" fill="#FDE68A" stroke="#4F46E5" strokeWidth="1.5" />
        <path d="M64 128 Q88 106 112 128" fill="#6366F1" />
        <text x="88" y="152" fontSize="7" fontWeight="800" textAnchor="middle" fill="#3730A3">
          {mode === 'diverse' ? 'UNIQUE TALENTS' : mode === 'audience' ? 'CONSENT FIRST' : 'FUTURE SELF ✓'}
        </text>
        {/* Right panel */}
        <rect x="148" y="54" width="214" height="96" rx="8" fill="#F8FAFC" stroke="#C7D2FE" strokeWidth="1.5" />
        <text x="160" y="74" fontSize="8" fontWeight="800" fill="#059669">
          {mode === 'diverse' ? 'AUTHENTIC TRAITS:' : mode === 'audience' ? 'WHO MIGHT SEE IT?' : 'SAFE TO SHARE:'}
        </text>
        <text x="160" y="92" fontSize="8" fill="#334155">
          {mode === 'diverse' ? '• Real hobbies & strengths' : mode === 'audience' ? '• Friends of friends & forwards' : '• Scratch & 3D projects (no address)'}
        </text>
        <text x="160" y="112" fontSize="8" fontWeight="800" fill="#E11D48">
          {mode === 'diverse' ? 'NO CLICHÉS:' : mode === 'audience' ? 'MY RULE:' : 'KEEP PRIVATE:'}
        </text>
        <text x="160" y="130" fontSize="8" fill="#334155">
          {mode === 'diverse' ? '• Everyone belongs in ICT' : mode === 'audience' ? '• Ask YES + hide school/street' : '• Street, school badge, passwords'}
        </text>
      </svg>
    );
  }

  if (imageId === 'stand-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          JUST A JOKE · RETALIATE · EXCUSES
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Kindness &amp; Upstander Alert
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Never retaliate or make excuses. Use S.T.A.N.D. to support safely and M.E.N.D. to repair harm!
        </p>
      </div>
    );
  }

  const isStandTopic =
    topicId === 'stand-group-chats' ||
    topicId === 'stand-gaming' ||
    topicId === 'stand-mend-trust' ||
    imageId === 'stand-campaign' ||
    imageId === 'stand-help' ||
    imageId === 'stand-mend';

  if (isStandTopic) {
    const mode =
      imageId === 'stand-help'
        ? 'help'
        : imageId === 'stand-mend'
        ? 'mend'
        : 'campaign';

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-rose-200 bg-gradient-to-b from-rose-50 via-parchment-50 to-emerald-50"
        role="img"
        aria-label="ICT-3 S.T.A.N.D. Digital Support Campaign Illustration"
      >
        <rect x="20" y="16" width="360" height="148" rx="12" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
        <rect x="20" y="16" width="360" height="26" rx="12" fill="#FFE4E6" />
        <text x="200" y="33" fontSize="9" fontWeight="800" textAnchor="middle" fill="#9F1239">
          {mode === 'help'
            ? '4 SAFE STEPS · STOP · SAVE · BLOCK · TELL'
            : mode === 'mend'
            ? 'M.E.N.D. · REBUILDING TRUST WITHOUT EXCUSES'
            : 'CLASS S.T.A.N.D. DIGITAL SUPPORT CAMPAIGN ✓'}
        </text>
        {/* Megaphone / Heart badge */}
        <rect x="38" y="54" width="102" height="96" rx="10" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
        <circle cx="89" cy="92" r="24" fill="#E11D48" />
        <text x="89" y="96" fontSize="14" fontWeight="800" textAnchor="middle" fill="#FFFFFF">
          {mode === 'help' ? '4×' : mode === 'mend' ? '🤝' : '★'}
        </text>
        <text x="89" y="134" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#9F1239">
          {mode === 'help' ? 'GET HELP SAFELY' : mode === 'mend' ? 'NO EXCUSES' : 'YOU ARE NOT ALONE'}
        </text>
        {/* Action steps */}
        <rect x="154" y="54" width="208" height="96" rx="8" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.5" />
        <text x="166" y="74" fontSize="8" fontWeight="800" fill="#166534">
          {mode === 'help' ? 'SAFE RESPONSE:' : mode === 'mend' ? 'M.E.N.D. REPAIR:' : 'UPSTANDER ACTIONS:'}
        </text>
        <text x="166" y="93" fontSize="8" fill="#334155">
          {mode === 'help' ? '1. Stop (never retaliate)' : mode === 'mend' ? '• Make a real apology' : '• Support with a kind DM'}
        </text>
        <text x="166" y="111" fontSize="8" fill="#334155">
          {mode === 'help' ? '2. Save screenshot proof' : mode === 'mend' ? '• Explain without "but..."' : '• Never forward mean posts'}
        </text>
        <text x="166" y="129" fontSize="8" fill="#334155">
          {mode === 'help' ? '3. Block & Tell trusted adult' : mode === 'mend' ? '• Notice feelings & Do repair' : '• Tell a trusted adult'}
        </text>
      </svg>
    );
  }

  if (imageId === 'healthy-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          AUTOPLAY · STREAK TRAP · NO PLAN
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Digital Well-Being Alert
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Relying only on willpower or impossible rules won&apos;t work. Spot the design trick and use settings, timers, and a Device Parking Spot!
        </p>
      </div>
    );
  }

  const isHealthyTopic =
    topicId === 'family-meals-sleep' ||
    topicId === 'homework-focus' ||
    topicId === 'weekend-balance' ||
    imageId === 'healthy-family-plan' ||
    imageId === 'healthy-design-tricks' ||
    imageId === 'healthy-resist-shield';

  if (isHealthyTopic) {
    const mode =
      imageId === 'healthy-design-tricks'
        ? 'tricks'
        : imageId === 'healthy-resist-shield'
        ? 'shield'
        : 'plan';

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 via-parchment-50 to-amber-50"
        role="img"
        aria-label="Healthy Habits · Digital Well-Being Lab Illustration"
      >
        <rect x="20" y="16" width="360" height="148" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
        <rect x="20" y="16" width="360" height="26" rx="12" fill="#CCFBF1" />
        <text x="200" y="33" fontSize="9" fontWeight="800" textAnchor="middle" fill="#115E59">
          {mode === 'tricks'
            ? 'ATTENTION DETECTIVE · SPOTTING DESIGN TRICKS'
            : mode === 'shield'
            ? 'RESISTANCE TOOLKIT · SETTINGS & HABITS'
            : 'FAMILY DEVICE-FREE MOMENTS PLAN ✓'}
        </text>
        {/* Left tablet mockup */}
        <rect x="38" y="54" width="110" height="96" rx="10" fill="#0F172A" />
        <rect x="44" y="60" width="98" height="84" rx="6" fill="#F8FAFC" />
        {mode === 'tricks' ? (
          <>
            <circle cx="132" cy="64" r="9" fill="#EF4444" />
            <text x="132" y="67" fontSize="7" fontWeight="800" textAnchor="middle" fill="#FFFFFF">99+</text>
            <rect x="52" y="72" width="82" height="24" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
            <text x="93" y="87" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#92400E">NEXT IN 3...2...1</text>
            <rect x="52" y="104" width="82" height="24" rx="4" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
            <text x="93" y="119" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#991B1B">STREAK EXPIRING!</text>
          </>
        ) : (
          <>
            <circle cx="93" cy="92" r="20" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
            <path d="M84 92 L90 98 L103 85" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="93" y="128" fontSize="7.5" fontWeight="800" textAnchor="middle" fill="#065F46">
              {mode === 'shield' ? 'AUTOPLAY: OFF' : 'PARKED AT 20:30'}
            </text>
          </>
        )}
        {/* Right summary card */}
        <rect x="166" y="54" width="196" height="96" rx="8" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5" />
        <text x="178" y="74" fontSize="8" fontWeight="800" fill="#0F766E">
          {mode === 'tricks' ? 'HOW HOOKS WORK:' : mode === 'shield' ? 'OUR 3 COUNTER-MOVES:' : 'OUR FAMILY AGREEMENT:'}
        </text>
        <text x="178" y="94" fontSize="8" fill="#334155">
          {mode === 'tricks' ? '• Autoplay removes stopping points' : mode === 'shield' ? '1. Turn OFF Autoplay' : '• Dinner table: 0 screens'}
        </text>
        <text x="178" y="112" fontSize="8" fill="#334155">
          {mode === 'tricks' ? '• Red badges trigger fake urgency' : mode === 'shield' ? '2. Mute non-human alerts' : '• Bedtime shelf: 20:30 – 07:30'}
        </text>
        <text x="178" y="130" fontSize="8" fill="#334155">
          {mode === 'tricks' ? '• Streaks create FOMO pressure' : mode === 'shield' ? '3. 15-min timer + Parking Spot' : '• Sunday check-in + ICT-11 review'}
        </text>
      </svg>
    );
  }

  if (imageId === 'portrait-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          ALTA · MORENA · SIMPÁTICA · LISTA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Taller de Escritores
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Una lista de adjetivos informa, pero no hace sentir. Elige un rasgo y desarróllalo con una figura que lo haga sentir.
        </p>
      </div>
    );
  }

  const isPortraitTopic =
    topicId === 'retrato-familia' ||
    topicId === 'retrato-referente' ||
    topicId === 'retrato-barrio' ||
    imageId === 'portrait-family' ||
    imageId === 'portrait-hero' ||
    imageId === 'portrait-neighbor';

  if (isPortraitTopic) {
    const theme =
      topicId === 'retrato-referente'
        ? 'hero'
        : topicId === 'retrato-barrio'
        ? 'neighbor'
        : topicId === 'retrato-familia'
        ? 'family'
        : imageId === 'portrait-hero'
        ? 'hero'
        : imageId === 'portrait-neighbor'
        ? 'neighbor'
        : 'family';

    const cfg =
      theme === 'hero'
        ? {
            border: 'border-indigo-200',
            bg: 'from-indigo-50 via-parchment-100 to-amber-50',
            frame: '#4F46E5',
            mat: '#EEF2FF',
            skin: '#F5D0A9',
            hair: '#1E293B',
            shirt: '#6366F1',
            title: 'GALERÍA LITERARIA · UN REFERENTE QUE ADMIRO',
            line1: '«Su esfuerzo es tan grande',
            line2: 'que las metas se apartan a su paso.»',
            tag: 'HIPÉRBOLE ✓',
          }
        : theme === 'neighbor'
        ? {
            border: 'border-emerald-200',
            bg: 'from-emerald-50 via-parchment-100 to-sky-50',
            frame: '#059669',
            mat: '#ECFDF5',
            skin: '#E8B98A',
            hair: '#78350F',
            shirt: '#10B981',
            title: 'GALERÍA LITERARIA · ALGUIEN DE MI BARRIO',
            line1: '«Cuando saluda, las persianas',
            line2: 'se suben solas para verle pasar.»',
            tag: 'PERSONIFICACIÓN ✓',
          }
        : {
            border: 'border-amber-200',
            bg: 'from-amber-50 via-parchment-100 to-rose-50',
            frame: '#B45309',
            mat: '#FFFBEB',
            skin: '#F3C9A0',
            hair: '#CBD5E1',
            shirt: '#F43F5E',
            title: 'GALERÍA LITERARIA · ALGUIEN DE MI FAMILIA',
            line1: '«Sus manos cuentan historias',
            line2: 'mientras teje el invierno.»',
            tag: 'PERSONIFICACIÓN ✓',
          };

    return (
      <svg
        viewBox="0 0 400 180"
        className={`w-full h-36 rounded-xl border ${cfg.border} bg-gradient-to-b ${cfg.bg}`}
        role="img"
        aria-label={`Retrato literario multimodal: ${cfg.title}`}
      >
        <text x="200" y="20" fontSize="9" fontWeight="800" textAnchor="middle" fill={cfg.frame}>
          {cfg.title}
        </text>
        {/* Cordel de la galería */}
        <line x1="20" y1="30" x2="380" y2="30" stroke="#94A3B8" strokeWidth="1" />
        <line x1="95" y1="30" x2="95" y2="40" stroke="#94A3B8" strokeWidth="1" />
        {/* Marco del retrato */}
        <rect x="40" y="40" width="110" height="128" rx="4" fill={cfg.frame} />
        <rect x="48" y="48" width="94" height="112" rx="2" fill={cfg.mat} />
        {/* Personaje */}
        <path d="M60 160 Q95 112 130 160 Z" fill={cfg.shirt} />
        <circle cx="95" cy="98" r="24" fill={cfg.skin} />
        <path d="M71 94 Q72 70 95 70 Q118 70 119 94 Q110 80 95 82 Q80 80 71 94 Z" fill={cfg.hair} />
        <circle cx="86" cy="98" r="2.4" fill="#1E293B" />
        <circle cx="104" cy="98" r="2.4" fill="#1E293B" />
        <path d="M86 109 Q95 116 104 109" fill="none" stroke="#9F1239" strokeWidth="2" strokeLinecap="round" />
        {/* Destellos de figura retórica */}
        <path d="M126 70 l4 -8 l4 8 l-8 0 Z" fill="#FBBF24" />
        <circle cx="62" cy="66" r="3" fill="#FBBF24" />
        {/* Hoja del texto */}
        <line x1="235" y1="30" x2="235" y2="44" stroke="#94A3B8" strokeWidth="1" />
        <rect x="170" y="44" width="200" height="120" rx="6" fill="#FFFFFF" stroke={cfg.frame} strokeWidth="1.5" />
        <text x="182" y="62" fontSize="7" fontWeight="800" fill={cfg.frame}>
          FÍSICO → CARÁCTER → CIERRE
        </text>
        <text x="182" y="82" fontSize="8.5" fontStyle="italic" fill="#334155">
          {cfg.line1}
        </text>
        <text x="182" y="96" fontSize="8.5" fontStyle="italic" fill="#334155">
          {cfg.line2}
        </text>
        <line x1="182" y1="110" x2="356" y2="110" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        <line x1="182" y1="120" x2="340" y2="120" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        <line x1="182" y1="130" x2="300" y2="130" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
        <rect x="182" y="140" width="90" height="16" rx="8" fill={cfg.mat} stroke={cfg.frame} strokeWidth="1" />
        <text x="227" y="151" fontSize="7" fontWeight="800" textAnchor="middle" fill={cfg.frame}>
          {cfg.tag}
        </text>
        <text x="320" y="151" fontSize="7" fontWeight="700" textAnchor="middle" fill="#64748B">
          tú · él · más ✓
        </text>
      </svg>
    );
  }

  if (imageId === 'podcast-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          UNA SOLA FUENTE · LECTURA MONÓTONA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Estudio de Divulgación
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: contrasta al menos dos fuentes fiables, evita exagerar datos y marca pausas y énfasis en el guion para que la voz se oiga nítida.
        </p>
      </div>
    );
  }

  const isPodcastTopic =
    topicId === 'ods-oceano' ||
    topicId === 'ods-clima' ||
    topicId === 'ods-agua' ||
    imageId === 'podcast-ocean' ||
    imageId === 'podcast-climate' ||
    imageId === 'podcast-water';

  if (isPodcastTopic) {
    const podTheme =
      topicId === 'ods-clima'
        ? 'climate'
        : topicId === 'ods-agua'
        ? 'water'
        : topicId === 'ods-oceano'
        ? 'ocean'
        : imageId === 'podcast-climate'
        ? 'climate'
        : imageId === 'podcast-water'
        ? 'water'
        : 'ocean';

    const cfg =
      podTheme === 'climate'
        ? {
            border: 'border-amber-200',
            bg: 'from-amber-50 via-parchment-100 to-emerald-50',
            stroke: '#D97706',
            headerBg: '#FEF3C7',
            headerText: '#92400E',
            title: 'PODCAST · ODS 13 · ACCIÓN POR EL CLIMA',
            badge: '2+ FUENTES · REGISTRO FORMAL · PROSODIA ✓',
            waveColor: '#D97706',
            accent: '#059669',
            tag: 'CALOR URBANO Y SOMBRA',
          }
        : podTheme === 'water'
        ? {
            border: 'border-sky-200',
            bg: 'from-sky-50 via-parchment-100 to-teal-50',
            stroke: '#0284C7',
            headerBg: '#E0F2FE',
            headerText: '#075985',
            title: 'PODCAST · ODS 6 · HUELLA HÍDRICA Y AHORRO',
            badge: '2+ FUENTES · REGISTRO FORMAL · PROSODIA ✓',
            waveColor: '#0284C7',
            accent: '#0D9488',
            tag: 'AGUA LIMPIA EN EL COLE',
          }
        : {
            border: 'border-indigo-200',
            bg: 'from-sky-50 via-parchment-100 to-indigo-50',
            stroke: '#0369A1',
            headerBg: '#E0F2FE',
            headerText: '#0C4A6E',
            title: 'PODCAST · ODS 14 · MICROPLÁSTICOS Y OCÉANO',
            badge: '2+ FUENTES · REGISTRO FORMAL · PROSODIA ✓',
            waveColor: '#0369A1',
            accent: '#4F46E5',
            tag: 'VIDA SUBMARINA EN ACCIÓN',
          };

    return (
      <svg
        viewBox="0 0 400 180"
        className={`w-full h-36 rounded-xl border ${cfg.border} bg-gradient-to-b ${cfg.bg}`}
        role="img"
        aria-label={`Estudio de grabación de podcast científico sobre ${cfg.title}`}
      >
        <rect x="22" y="18" width="356" height="144" rx="12" fill="#FFFFFF" stroke={cfg.stroke} strokeWidth="2" />
        <rect x="22" y="18" width="356" height="28" rx="12" fill={cfg.headerBg} />
        <text x="200" y="36" fontSize="9" fontWeight="800" textAnchor="middle" fill={cfg.headerText}>
          {cfg.title}
        </text>
        {/* Micrófono de estudio */}
        <rect x="44" y="60" width="68" height="84" rx="10" fill="#F8FAFC" stroke={cfg.stroke} strokeWidth="1.5" />
        <rect x="68" y="70" width="20" height="32" rx="10" fill={cfg.stroke} />
        <path d="M60 92 A18 18 0 0 0 96 92" fill="none" stroke={cfg.stroke} strokeWidth="2" />
        <line x1="78" y1="110" x2="78" y2="124" stroke={cfg.stroke} strokeWidth="2" />
        <line x1="66" y1="124" x2="90" y2="124" stroke={cfg.stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="98" cy="70" r="4" fill="#E11D48" />
        <text x="78" y="138" fontSize="6.8" fontWeight="800" textAnchor="middle" fill="#E11D48">
          EN EL AIRE
        </text>
        {/* Onda sonora + Guion con pausas */}
        <rect x="124" y="60" width="238" height="50" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="136" y="74" fontSize="7" fontWeight="700" fill={cfg.headerText}>
          GUION: ENGANCHA → EXPLICA → INVITA A ACTUAR
        </text>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((i) => {
          const heights = [8, 16, 22, 12, 6, 18, 26, 14, 10, 24, 18, 8, 14, 22, 16, 10, 18, 9];
          const h = heights[i % heights.length];
          return (
            <rect
              key={i}
              x={138 + i * 12}
              y={94 - h / 2}
              width="5"
              height={h}
              rx="2.5"
              fill={i % 4 === 0 ? cfg.accent : cfg.waveColor}
            />
          );
        })}
        {/* Insignia inferior */}
        <rect x="124" y="118" width="144" height="26" rx="7" fill={cfg.headerBg} />
        <text x="196" y="134" fontSize="7" fontWeight="800" textAnchor="middle" fill={cfg.headerText}>
          {cfg.tag}
        </text>
        <rect x="274" y="118" width="88" height="26" rx="7" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.2" />
        <text x="318" y="134" fontSize="6.8" fontWeight="800" textAnchor="middle" fill="#065F46">
          GALA S9 · RIGOR ✓
        </text>
      </svg>
    );
  }

  if (imageId === 'manual-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          ADORNOS SIN CLARIDAD · TONO NEGATIVO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Maquetación ética
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: cada icono debe aclarar un paso concreto (no adornar) y las normas se formulan en positivo para el bien común.
        </p>
      </div>
    );
  }

  const isManualTopic =
    topicId === 'manual-pasillos' ||
    topicId === 'manual-patio' ||
    topicId === 'manual-material' ||
    imageId === 'manual-corridor' ||
    imageId === 'manual-patio' ||
    imageId === 'manual-materials';

  if (isManualTopic) {
    const manualTheme =
      topicId === 'manual-patio'
        ? 'patio'
        : topicId === 'manual-material'
        ? 'materials'
        : topicId === 'manual-pasillos'
        ? 'corridor'
        : imageId === 'manual-patio'
        ? 'patio'
        : imageId === 'manual-materials'
        ? 'materials'
        : 'corridor';

    if (manualTheme === 'patio') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-parchment-100 to-teal-50"
          role="img"
          aria-label="Manual accesible de patio inclusivo con pasos numerados e iconos de turnos compartidos"
        >
          <rect x="24" y="20" width="352" height="140" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <rect x="24" y="20" width="352" height="30" rx="12" fill="#D1FAE5" />
          <text x="200" y="39" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="#065F46">
            MANUAL · PATIO INCLUSIVO Y TURNOS DE JUEGO
          </text>
          {/* Paso 1 */}
          <rect x="40" y="62" width="98" height="82" rx="8" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="56" cy="76" r="9" fill="#059669" />
          <text x="56" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">1</text>
          <circle cx="89" cy="100" r="14" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <path d="M80 100 H98 M89 91 V109" stroke="#059669" strokeWidth="1.5" />
          <text x="89" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">ACORDAR REGLAS</text>
          {/* Paso 2 */}
          <rect x="151" y="62" width="98" height="82" rx="8" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="167" cy="76" r="9" fill="#059669" />
          <text x="167" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">2</text>
          <circle cx="200" cy="100" r="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.5" />
          <path d="M193 96 A9 9 0 1 1 193 104" fill="none" stroke="#0D9488" strokeWidth="2" />
          <polygon points="191,92 197,95 192,99" fill="#0D9488" />
          <text x="200" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">ROTAR TURNOS</text>
          {/* Paso 3 */}
          <rect x="262" y="62" width="98" height="82" rx="8" fill="#ECFDF5" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="278" cy="76" r="9" fill="#059669" />
          <text x="278" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">3</text>
          <rect x="296" y="88" width="30" height="22" rx="4" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" />
          <path d="M303 99 L309 105 L320 93" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          <text x="311" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">RECOGER MATERIAL</text>
        </svg>
      );
    }

    if (manualTheme === 'materials') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-sky-50"
          role="img"
          aria-label="Manual accesible de cuidado del material compartido del aula con pictogramas claros"
        >
          <rect x="24" y="20" width="352" height="140" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <rect x="24" y="20" width="352" height="30" rx="12" fill="#FEF3C7" />
          <text x="200" y="39" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="#92400E">
            MANUAL · CUIDADO DEL MATERIAL COMPARTIDO
          </text>
          {/* Paso 1 */}
          <rect x="40" y="62" width="98" height="82" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="56" cy="76" r="9" fill="#D97706" />
          <text x="56" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">1</text>
          <rect x="74" y="90" width="30" height="18" rx="3" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
          <line x1="80" y1="99" x2="98" y2="99" stroke="#D97706" strokeWidth="2" />
          <text x="89" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">TAPAR Y REVISAR</text>
          {/* Paso 2 */}
          <rect x="151" y="62" width="98" height="82" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="167" cy="76" r="9" fill="#D97706" />
          <text x="167" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">2</text>
          <rect x="184" y="88" width="32" height="22" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <line x1="184" y1="96" x2="216" y2="96" stroke="#B45309" strokeWidth="1.5" />
          <text x="200" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">BANDEJA Y BALDA</text>
          {/* Paso 3 */}
          <rect x="262" y="62" width="98" height="82" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="278" cy="76" r="9" fill="#D97706" />
          <text x="278" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">3</text>
          <circle cx="311" cy="99" r="13" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <path d="M304 99 L309 104 L319 93" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          <text x="311" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">LISTO PARA TODOS</text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 via-parchment-100 to-sky-50"
        role="img"
        aria-label="Manual accesible de pasillos en calma con pictogramas funcionales y normas en positivo"
      >
        <rect x="24" y="20" width="352" height="140" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
        <rect x="24" y="20" width="352" height="30" rx="12" fill="#CCFBF1" />
        <text x="200" y="39" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="#115E59">
          MANUAL · PASILLOS EN CALMA Y SEGUROS
        </text>
        {/* Paso 1 */}
        <rect x="40" y="62" width="98" height="82" rx="8" fill="#F0FDFA" stroke="#2DD4BF" strokeWidth="1.5" />
        <circle cx="56" cy="76" r="9" fill="#0D9488" />
        <text x="56" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">1</text>
        <line x1="74" y1="99" x2="100" y2="99" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="98,93 108,99 98,105" fill="#0D9488" />
        <text x="89" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">DERECHA Y CALMA</text>
        {/* Paso 2 */}
        <rect x="151" y="62" width="98" height="82" rx="8" fill="#F0FDFA" stroke="#2DD4BF" strokeWidth="1.5" />
        <circle cx="167" cy="76" r="9" fill="#0D9488" />
        <text x="167" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">2</text>
        <polygon points="186,96 194,96 202,89 202,109 194,102 186,102" fill="#0D9488" />
        <path d="M207 95 Q212 99 207 103" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
        <text x="200" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">VOZ SUAVE</text>
        {/* Paso 3 */}
        <rect x="262" y="62" width="98" height="82" rx="8" fill="#F0FDFA" stroke="#2DD4BF" strokeWidth="1.5" />
        <circle cx="278" cy="76" r="9" fill="#0D9488" />
        <text x="278" y="79" fontSize="8" fontWeight="800" textAnchor="middle" fill="#FFFFFF">3</text>
        <circle cx="311" cy="99" r="13" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        <path d="M304 99 L309 104 L319 93" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        <text x="311" y="132" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">PROBADO EN S8 ✓</text>
      </svg>
    );
  }

  if (imageId === 'transmedia-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          REPITE EL TEXTO · SALTOS DE TIEMPO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Mundo Expandido
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: la expansión audiovisual debe aportar información NUEVA sin repetir el texto, con tiempos verbales coherentes y buena prosodia.
        </p>
      </div>
    );
  }

  const isTransmediaTopic =
    topicId === 'enigma-faro' ||
    topicId === 'enigma-reloj' ||
    topicId === 'enigma-portal' ||
    imageId === 'transmedia-podcast' ||
    imageId === 'transmedia-video' ||
    imageId === 'transmedia-chroma';

  if (isTransmediaTopic) {
    const tmTheme =
      topicId === 'enigma-reloj'
        ? 'video'
        : topicId === 'enigma-portal'
        ? 'chroma'
        : topicId === 'enigma-faro'
        ? 'podcast'
        : imageId === 'transmedia-video'
        ? 'video'
        : imageId === 'transmedia-chroma'
        ? 'chroma'
        : 'podcast';

    if (tmTheme === 'video') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-100 to-sky-50"
          role="img"
          aria-label="Relato Base coordinado con una extensión de vídeo y código QR para la Gala Transmedia"
        >
          {/* Relato Base */}
          <rect x="24" y="42" width="156" height="114" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="38" y="60" fontSize="8" fontWeight="700" fill="#3730A3">
            RELATO BASE · TEXTO
          </text>
          <line x1="38" y1="73" x2="166" y2="73" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="38" y1="87" x2="158" y2="87" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="38" y1="101" x2="164" y2="101" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="38" y="114" width="128" height="16" rx="6" fill="#E0E7FF" />
          <text x="102" y="125" fontSize="7" fontWeight="700" textAnchor="middle" fill="#3730A3">
            TIEMPOS + ; + CONCORDANCIA ✓
          </text>
          <text x="102" y="146" fontSize="7" fontWeight="700" textAnchor="middle" fill="#6366F1">
            REVISADO · CRÍTICOS AMIGOS
          </text>
          {/* Flecha de expansión */}
          <line x1="184" y1="98" x2="204" y2="98" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="202,93 211,98 202,103" fill="#0284C7" />
          {/* Extensión Vídeo + QR */}
          <rect x="214" y="42" width="162" height="114" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="228" y="54" width="76" height="52" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <polygon points="258,69 258,91 278,80" fill="#0369A1" />
          {/* Mini QR */}
          <rect x="314" y="54" width="48" height="52" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <rect x="320" y="60" width="10" height="10" fill="#0F172A" />
          <rect x="346" y="60" width="10" height="10" fill="#0F172A" />
          <rect x="320" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="334" y="75" width="9" height="9" fill="#0284C7" />
          <text x="295" y="122" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            VÍDEO: PISTA NUEVA EN QR
          </text>
          <rect x="228" y="129" width="134" height="18" rx="7" fill="#E0F2FE" />
          <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#075985">
            GALA TRANSMEDIA · 4.º ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#3730A3">
            SA1 · Mundo Expandido: Relato Base + Vídeo con QR
          </text>
        </svg>
      );
    }

    if (tmTheme === 'chroma') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-parchment-100 to-amber-50"
          role="img"
          aria-label="Relato Base coordinado con una escena de croma y código QR para la Gala Transmedia"
        >
          <rect x="24" y="42" width="156" height="114" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="38" y="60" fontSize="8" fontWeight="700" fill="#065F46">
            RELATO BASE · TEXTO
          </text>
          <line x1="38" y1="73" x2="166" y2="73" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="38" y1="87" x2="158" y2="87" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="38" y1="101" x2="164" y2="101" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="38" y="114" width="128" height="16" rx="6" fill="#DCFCE7" />
          <text x="102" y="125" fontSize="7" fontWeight="700" textAnchor="middle" fill="#166534">
            FICHA 5 · SIN REPETIR ✓
          </text>
          <text x="102" y="146" fontSize="7" fontWeight="700" textAnchor="middle" fill="#059669">
            EL ENIGMA SE EXPANDE
          </text>
          <line x1="184" y1="98" x2="204" y2="98" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="202,93 211,98 202,103" fill="#059669" />
          <rect x="214" y="42" width="162" height="114" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <rect x="228" y="54" width="76" height="52" rx="6" fill="#BBF7D0" stroke="#059669" strokeWidth="1.5" />
          <text x="266" y="77" fontSize="14" textAnchor="middle">
            🎬
          </text>
          <text x="266" y="96" fontSize="7" fontWeight="800" textAnchor="middle" fill="#166534">
            ESCENA CROMA
          </text>
          <rect x="314" y="54" width="48" height="52" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <rect x="320" y="60" width="10" height="10" fill="#0F172A" />
          <rect x="346" y="60" width="10" height="10" fill="#0F172A" />
          <rect x="320" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="334" y="75" width="9" height="9" fill="#059669" />
          <text x="295" y="122" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
            CROMA: ESCENA NUEVA EN QR
          </text>
          <rect x="228" y="129" width="134" height="18" rx="7" fill="#DCFCE7" />
          <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            GALA TRANSMEDIA · 4.º ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
            SA1 · Mundo Expandido: Relato Base + Escena Croma
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-indigo-50"
        role="img"
        aria-label="Relato Base coordinado con una extensión de podcast y código QR para la Gala Transmedia"
      >
        <rect x="24" y="42" width="156" height="114" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <text x="38" y="60" fontSize="8" fontWeight="700" fill="#92400E">
          RELATO BASE · TEXTO
        </text>
        <line x1="38" y1="73" x2="166" y2="73" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="38" y1="87" x2="158" y2="87" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="38" y1="101" x2="164" y2="101" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="38" y="114" width="128" height="16" rx="6" fill="#FEF3C7" />
        <text x="102" y="125" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          DOS LENGUAJES · 0 REPETIR ✓
        </text>
        <text x="102" y="146" fontSize="7" fontWeight="700" textAnchor="middle" fill="#B45309">
          CÁPSULA TRANSMEDIA
        </text>
        <line x1="184" y1="98" x2="204" y2="98" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="202,93 211,98 202,103" fill="#D97706" />
        <rect x="214" y="42" width="162" height="114" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
        <rect x="228" y="54" width="76" height="52" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
        <text x="266" y="77" fontSize="14" textAnchor="middle">
          🎙️
        </text>
        <text x="266" y="96" fontSize="7" fontWeight="800" textAnchor="middle" fill="#3730A3">
          PODCAST PISTA
        </text>
        <rect x="314" y="54" width="48" height="52" rx="4" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
        <rect x="320" y="60" width="10" height="10" fill="#0F172A" />
        <rect x="346" y="60" width="10" height="10" fill="#0F172A" />
        <rect x="320" y="88" width="10" height="10" fill="#0F172A" />
        <rect x="334" y="75" width="9" height="9" fill="#D97706" />
        <text x="295" y="122" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
          AUDIO NUEVO CON PROSODIA
        </text>
        <rect x="228" y="129" width="134" height="18" rx="7" fill="#FEF3C7" />
        <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          GALA TRANSMEDIA · 4.º ✓
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA1 · Mundo Expandido: Relato Base + Podcast con QR
        </text>
      </svg>
    );
  }

  if (imageId === 'verify-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN FUENTES · SOLO APARIENCIA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Fiabilómetro Digital
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: nunca creas algo solo por su diseño bonito. Aplica los 4 criterios, contrasta mínimo 2 fuentes y cita de dónde sale tu dictamen.
        </p>
      </div>
    );
  }

  const isVerifyTopic =
    topicId === 'bulo-salud' ||
    topicId === 'bulo-ciencia' ||
    topicId === 'bulo-colegio' ||
    imageId === 'verify-infographic' ||
    imageId === 'verify-podcast' ||
    imageId === 'verify-report';

  if (isVerifyTopic) {
    const verifyTheme =
      topicId === 'bulo-ciencia'
        ? 'podcast'
        : topicId === 'bulo-colegio'
        ? 'report'
        : topicId === 'bulo-salud'
        ? 'infographic'
        : imageId === 'verify-podcast'
        ? 'podcast'
        : imageId === 'verify-report'
        ? 'report'
        : 'infographic';

    if (verifyTheme === 'podcast') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-100 to-sky-50"
          role="img"
          aria-label="Podcast de desmentido científico publicado con código QR y fuentes contrastadas"
        >
          {/* Tarjeta Fiabilómetro + Podcast */}
          <rect x="26" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <rect x="40" y="54" width="146" height="18" rx="5" fill="#FEE2E2" />
          <text x="113" y="66" fontSize="8" fontWeight="800" textAnchor="middle" fill="#B91C1C">
            DICTAMEN: BULO DESMENTIDO
          </text>
          <text x="40" y="88" fontSize="7.5" fontWeight="700" fill="#312E81">
            ✓ Autor y fecha comprobados
          </text>
          <text x="40" y="103" fontSize="7.5" fontWeight="700" fill="#312E81">
            ✓ 2+ fuentes científicas citadas
          </text>
          <text x="40" y="118" fontSize="7.5" fontWeight="700" fill="#312E81">
            ✓ Según los datos oficiales...
          </text>
          <rect x="40" y="128" width="146" height="17" rx="7" fill="#E0E7FF" />
          <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            PODCAST FAKE HUNTER
          </text>
          {/* Panel QR Gala de Detectives */}
          <rect x="216" y="42" width="158" height="114" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="265" y="54" width="60" height="52" rx="4" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="271" y="60" width="13" height="13" fill="#0F172A" />
          <rect x="306" y="60" width="13" height="13" fill="#0F172A" />
          <rect x="271" y="87" width="13" height="13" fill="#0F172A" />
          <rect x="290" y="74" width="10" height="10" fill="#0284C7" />
          <rect x="307" y="87" width="6" height="6" fill="#0F172A" />
          <text x="295" y="122" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            AUDIO DESMENTIDO EN QR
          </text>
          <rect x="232" y="129" width="126" height="18" rx="7" fill="#E0F2FE" />
          <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#075985">
            GALA DE DETECTIVES ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#3730A3">
            SA2 · Detectives del saber digital: Desmentido en podcast
          </text>
        </svg>
      );
    }

    if (verifyTheme === 'report') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-teal-50"
          role="img"
          aria-label="Informe de verificación riguroso con 4 criterios del Fiabilómetro y fuentes citadas"
        >
          <rect x="26" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <rect x="40" y="54" width="146" height="18" rx="5" fill="#FEF3C7" />
          <text x="113" y="66" fontSize="8" fontWeight="800" textAnchor="middle" fill="#92400E">
            INFORME DE VERIFICACIÓN
          </text>
          <text x="40" y="88" fontSize="7.5" fontWeight="700" fill="#78350F">
            ✓ Hecho ≠ Opinión separados
          </text>
          <text x="40" y="103" fontSize="7.5" fontWeight="700" fill="#78350F">
            ✓ 4 criterios del Fiabilómetro
          </text>
          <text x="40" y="118" fontSize="7.5" fontWeight="700" fill="#78350F">
            ✓ Fuentes contrastadas y citadas
          </text>
          <rect x="40" y="128" width="146" height="17" rx="7" fill="#CCFBF1" />
          <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            CIUDADANÍA DIGITAL ✓
          </text>
          {/* Medidor Fiabilómetro */}
          <rect x="216" y="42" width="158" height="114" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <path d="M248 98 A48 48 0 0 1 342 98" fill="none" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round" />
          <path d="M248 98 A48 48 0 0 1 286 52" fill="none" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />
          <path d="M286 52 A48 48 0 0 1 322 60" fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
          <path d="M322 60 A48 48 0 0 1 342 98" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
          <line x1="295" y1="98" x2="328" y2="74" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="295" cy="98" r="5" fill="#0F172A" />
          <text x="295" y="121" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            FIABILÓMETRO DIGITAL
          </text>
          <rect x="232" y="129" width="126" height="18" rx="7" fill="#DCFCE7" />
          <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            VERIFICADO CON QR ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
            SA2 · Detectives del saber digital: Rigor y contraste
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-parchment-100 to-sky-50"
        role="img"
        aria-label="Infografía de desmentido publicada con código QR, evidencias y fuentes libres citadas"
      >
        {/* Infografía visual clara */}
        <rect x="26" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
        <rect x="40" y="54" width="146" height="18" rx="5" fill="#FEE2E2" />
        <text x="113" y="66" fontSize="8" fontWeight="800" textAnchor="middle" fill="#B91C1C">
          ¡ALTO AL BULO! · INFOGRAFÍA
        </text>
        <text x="40" y="88" fontSize="7.5" fontWeight="700" fill="#065F46">
          1. Qué afirmaba el bulo viral
        </text>
        <text x="40" y="103" fontSize="7.5" fontWeight="700" fill="#065F46">
          2. Por qué es falso (evidencias)
        </text>
        <text x="40" y="118" fontSize="7.5" fontWeight="700" fill="#065F46">
          3. 2+ fuentes fiables citadas
        </text>
        <rect x="40" y="128" width="146" height="17" rx="7" fill="#DCFCE7" />
        <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          DISEÑO + RIGOR (CC BY) ✓
        </text>
        {/* Panel QR Gala */}
        <rect x="216" y="42" width="158" height="114" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
        <rect x="265" y="54" width="60" height="52" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
        <rect x="271" y="60" width="13" height="13" fill="#0F172A" />
        <rect x="306" y="60" width="13" height="13" fill="#0F172A" />
        <rect x="271" y="87" width="13" height="13" fill="#0F172A" />
        <rect x="290" y="74" width="10" height="10" fill="#059669" />
        <rect x="307" y="87" width="6" height="6" fill="#0F172A" />
        <text x="295" y="122" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
          DESMENTIDO CON QR
        </text>
        <rect x="232" y="129" width="126" height="18" rx="7" fill="#DCFCE7" />
        <text x="295" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          GALA DE DETECTIVES ✓
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
          SA2 · Detectives del saber digital: Infografía verificada
        </text>
      </svg>
    );
  }

  if (imageId === 'voices-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN ORDEN · PREGUNTAS SÍ/NO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Voces Cercanas
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: haz preguntas abiertas, ordena la vida con marcadores temporales, cambia palabras comodín y revisa con «Críticos Amigos».
        </p>
      </div>
    );
  }

  const isVoicesTopic =
    topicId === 'abuelo-escuela' ||
    topicId === 'vecina-barrio' ||
    topicId === 'oficio-antiguo' ||
    imageId === 'voices-grandpa' ||
    imageId === 'voices-neighbor' ||
    imageId === 'voices-artisan';

  if (isVoicesTopic) {
    const voicesTheme =
      topicId === 'vecina-barrio'
        ? 'neighbor'
        : topicId === 'oficio-antiguo'
        ? 'artisan'
        : topicId === 'abuelo-escuela'
        ? 'grandpa'
        : imageId === 'voices-neighbor'
        ? 'neighbor'
        : imageId === 'voices-artisan'
        ? 'artisan'
        : 'grandpa';

    if (voicesTheme === 'neighbor') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 via-parchment-100 to-amber-50"
          role="img"
          aria-label="Relato biográfico publicado con código QR sobre la historia del barrio para la Gala de Voces Cercanas"
        >
          {/* Hoja de relato biográfico */}
          <rect x="26" y="42" width="176" height="114" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="40" y="61" fontSize="8" fontWeight="700" fill="#115E59">
            MEMORIA DEL BARRIO · 4.º
          </text>
          <line x1="40" y1="74" x2="188" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="102" x2="186" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="116" x2="164" y2="116" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="40" y="128" width="146" height="17" rx="6" fill="#CCFBF1" />
          <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            INFANCIA → JUVENTUD → HOY ✓
          </text>
          {/* Tarjeta QR de la Gala */}
          <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          {/* Patrón QR estilizado */}
          <rect x="266" y="54" width="60" height="54" rx="4" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
          <rect x="272" y="60" width="14" height="14" fill="#1E293B" />
          <rect x="306" y="60" width="14" height="14" fill="#1E293B" />
          <rect x="272" y="88" width="14" height="14" fill="#1E293B" />
          <rect x="291" y="75" width="10" height="10" fill="#0D9488" />
          <rect x="306" y="88" width="6" height="6" fill="#1E293B" />
          <rect x="314" y="96" width="6" height="6" fill="#1E293B" />
          <text x="296" y="123" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            ESCUCHA CON CÓDIGO QR
          </text>
          <rect x="234" y="130" width="124" height="18" rx="7" fill="#FEF3C7" />
          <text x="296" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            GALA VOCES CERCANAS
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#115E59">
            SA3 · Voces cercanas: Relato biográfico con QR (Barrio)
          </text>
        </svg>
      );
    }

    if (voicesTheme === 'artisan') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-100 to-amber-50"
          role="img"
          aria-label="Relato biográfico publicado con código QR sobre un oficio tradicional para la Gala de Voces Cercanas"
        >
          <rect x="26" y="42" width="176" height="114" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="40" y="61" fontSize="8" fontWeight="700" fill="#3730A3">
            OFICIOS CON MEMORIA · 4.º
          </text>
          <line x1="40" y1="74" x2="188" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="102" x2="186" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="40" y1="116" x2="164" y2="116" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="40" y="128" width="146" height="17" rx="6" fill="#E0E7FF" />
          <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            SINÓNIMOS Y COHESIÓN ✓
          </text>
          <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <rect x="266" y="54" width="60" height="54" rx="4" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.5" />
          <rect x="272" y="60" width="14" height="14" fill="#1E293B" />
          <rect x="306" y="60" width="14" height="14" fill="#1E293B" />
          <rect x="272" y="88" width="14" height="14" fill="#1E293B" />
          <rect x="291" y="75" width="10" height="10" fill="#4F46E5" />
          <rect x="306" y="88" width="6" height="6" fill="#1E293B" />
          <rect x="314" y="96" width="6" height="6" fill="#1E293B" />
          <text x="296" y="123" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            AUDIO + RELATO EN QR
          </text>
          <rect x="234" y="130" width="124" height="18" rx="7" fill="#E0E7FF" />
          <text x="296" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            GALA VOCES CERCANAS
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#3730A3">
            SA3 · Voces cercanas: Relato biográfico de un oficio
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-rose-50"
        role="img"
        aria-label="Relato biográfico publicado con código QR sobre la escuela de antes de un abuelo o abuela"
      >
        {/* Relato biográfico */}
        <rect x="26" y="42" width="176" height="114" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <text x="40" y="61" fontSize="8" fontWeight="700" fill="#92400E">
          LA ESCUELA DE ANTES · 4.º
        </text>
        <line x1="40" y1="74" x2="188" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="40" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="40" y1="102" x2="186" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="40" y1="116" x2="164" y2="116" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="40" y="128" width="146" height="17" rx="6" fill="#FEF3C7" />
        <text x="113" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          CRÍTICOS AMIGOS + QR ✓
        </text>
        {/* Tarjeta QR y Gala */}
        <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
        <rect x="266" y="54" width="60" height="54" rx="4" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.5" />
        <rect x="272" y="60" width="14" height="14" fill="#1E293B" />
        <rect x="306" y="60" width="14" height="14" fill="#1E293B" />
        <rect x="272" y="88" width="14" height="14" fill="#1E293B" />
        <rect x="291" y="75" width="10" height="10" fill="#E11D48" />
        <rect x="306" y="88" width="6" height="6" fill="#1E293B" />
        <rect x="314" y="96" width="6" height="6" fill="#1E293B" />
        <text x="296" y="123" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#9F1239">
          VOZ ENTONADA + QR
        </text>
        <rect x="234" y="130" width="124" height="18" rx="7" fill="#FFE4E6" />
        <text x="296" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#9F1239">
          GALA VOCES CERCANAS
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA3 · Voces cercanas: El baúl de los recuerdos
        </text>
      </svg>
    );
  }

  if (imageId === 'bio-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          VIVENCIAS SIN ORDEN · SIN REVISAR
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Álbum Autobiográfico
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: ordena tus hitos en pasado con adverbios de tiempo, liga tus emociones y cuida la caligrafía e ilustración para las familias.
        </p>
      </div>
    );
  }

  const isBioTopic =
    topicId === 'mis-logros' ||
    topicId === 'amistad-aula' ||
    topicId === 'proyectos-lengua' ||
    imageId === 'bio-milestones' ||
    imageId === 'bio-friends' ||
    imageId === 'bio-projects';

  if (isBioTopic) {
    const bioTheme =
      topicId === 'amistad-aula'
        ? 'friends'
        : topicId === 'proyectos-lengua'
        ? 'projects'
        : topicId === 'mis-logros'
        ? 'milestones'
        : imageId === 'bio-friends'
        ? 'friends'
        : imageId === 'bio-projects'
        ? 'projects'
        : 'milestones';

    if (bioTheme === 'friends') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-rose-200 bg-gradient-to-b from-rose-50 via-amber-50 to-parchment-100"
          role="img"
          aria-label="Álbum autobiográfico El rastro de mis pasos centrado en amistades y convivencias de 3.º"
        >
          {/* Álbum abierto */}
          <rect x="26" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
          <line x1="109" y1="42" x2="109" y2="156" stroke="#FDA4AF" strokeWidth="1.5" />
          {/* Foto pegada en la página izquierda */}
          <rect x="38" y="54" width="58" height="44" rx="5" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1.5" />
          <text x="67" y="81" fontSize="18" textAnchor="middle">
            🤝
          </text>
          <text x="67" y="114" fontSize="7" fontWeight="700" textAnchor="middle" fill="#9F1239">
            AMISTAD EN 3.º
          </text>
          {/* Texto en página derecha */}
          <line x1="118" y1="60" x2="180" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="118" y1="74" x2="176" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="118" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="118" y1="102" x2="170" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="118" y="118" width="64" height="16" rx="6" fill="#FFE4E6" />
          <text x="150" y="129" fontSize="7" fontWeight="700" textAnchor="middle" fill="#9F1239">
            EN PASADO ✓
          </text>
          {/* Línea de vida y Círculo */}
          <rect x="210" y="42" width="164" height="114" rx="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <line x1="226" y1="76" x2="358" y2="76" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="242" cy="76" r="6" fill="#FB7185" />
          <circle cx="292" cy="76" r="6" fill="#F59E0B" />
          <circle cx="342" cy="76" r="6" fill="#10B981" />
          <text x="292" y="60" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            PRIMERO · LUEGO · AL FINAL
          </text>
          <text x="292" y="106" fontSize="8" fontWeight="700" textAnchor="middle" fill="#9F1239">
            EL RASTRO DE MIS PASOS
          </text>
          <rect x="224" y="120" width="136" height="22" rx="8" fill="#FEF3C7" />
          <text x="292" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            EXPOSICIÓN A FAMILIAS ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#9F1239">
            SA9 · Mi biografía escolar: Recuerdos y amistad en 3.º
          </text>
        </svg>
      );
    }

    if (bioTheme === 'projects') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 via-parchment-100 to-sky-50"
          role="img"
          aria-label="Álbum autobiográfico El rastro de mis pasos con los proyectos de Lengua de todo el curso"
        >
          {/* Álbum abierto */}
          <rect x="26" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <line x1="109" y1="42" x2="109" y2="156" stroke="#99F6E4" strokeWidth="1.5" />
          <rect x="38" y="54" width="58" height="44" rx="5" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="1.5" />
          <text x="67" y="81" fontSize="18" textAnchor="middle">
            🎙️
          </text>
          <text x="67" y="114" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
            PROYECTOS 3.º
          </text>
          <line x1="118" y1="60" x2="180" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="118" y1="74" x2="176" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="118" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="118" y1="102" x2="170" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="118" y="118" width="64" height="16" rx="6" fill="#CCFBF1" />
          <text x="150" y="129" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
            IMAGEN+TEXTO ✓
          </text>
          {/* Línea de vida del año */}
          <rect x="210" y="42" width="164" height="114" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <line x1="226" y1="76" x2="358" y2="76" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="242" cy="76" r="6" fill="#6366F1" />
          <circle cx="292" cy="76" r="6" fill="#0D9488" />
          <circle cx="342" cy="76" r="6" fill="#F59E0B" />
          <text x="292" y="60" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            CUENTO · RADIO · POEMA · BIO
          </text>
          <text x="292" y="106" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F766E">
            CÁPSULA DEL TIEMPO
          </text>
          <rect x="224" y="120" width="136" height="22" rx="8" fill="#E0F2FE" />
          <text x="292" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#075985">
            EXPOSICIÓN A FAMILIAS ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#115E59">
            SA9 · Mi biografía escolar: Un año de proyectos en Lengua
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-emerald-50"
        role="img"
        aria-label="Álbum autobiográfico El rastro de mis pasos con línea de vida, logros y emociones de 3.º"
      >
        {/* Álbum abierto */}
        <rect x="26" y="42" width="166" height="114" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <line x1="109" y1="42" x2="109" y2="156" stroke="#FCD34D" strokeWidth="1.5" />
        <rect x="38" y="54" width="58" height="44" rx="5" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="67" y="81" fontSize="18" textAnchor="middle">
          🌟
        </text>
        <text x="67" y="114" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          MIS LOGROS 3.º
        </text>
        <line x1="118" y1="60" x2="180" y2="60" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="118" y1="74" x2="176" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="118" y1="88" x2="180" y2="88" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="118" y1="102" x2="170" y2="102" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="118" y="118" width="64" height="16" rx="6" fill="#DCFCE7" />
        <text x="150" y="129" fontSize="7" fontWeight="700" textAnchor="middle" fill="#166534">
          CALIGRAFÍA ✓
        </text>
        {/* Línea de vida y exposición */}
        <rect x="210" y="42" width="164" height="114" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
        <line x1="226" y1="76" x2="358" y2="76" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="242" cy="76" r="6" fill="#F59E0B" />
        <circle cx="292" cy="76" r="6" fill="#10B981" />
        <circle cx="342" cy="76" r="6" fill="#0EA5E9" />
        <text x="292" y="60" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
          1.º TRIM · 2.º TRIM · 3.º TRIM
        </text>
        <text x="292" y="106" fontSize="8" fontWeight="700" textAnchor="middle" fill="#92400E">
          EL RASTRO DE MIS PASOS
        </text>
        <rect x="224" y="120" width="136" height="22" rx="8" fill="#DCFCE7" />
        <text x="292" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          BASTÓN DE LA PALABRA ✓
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA9 · Mi biografía escolar: Álbum ilustrado final
        </text>
      </svg>
    );
  }

  if (imageId === 'tale-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN DESENLACE · SIN REVISAR
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de la Biblioteca de Fantasía
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: un cuento necesita inicio, nudo y desenlace, concordancia, punto y mayúscula y una edición limpia e ilustrada.
        </p>
      </div>
    );
  }

  const isTaleTopic =
    topicId === 'llave-oxidada' ||
    topicId === 'pluma-dorada' ||
    topicId === 'mapa-quemado' ||
    imageId === 'tale-key' ||
    imageId === 'tale-feather' ||
    imageId === 'tale-map';

  if (isTaleTopic) {
    const taleTheme =
      topicId === 'pluma-dorada'
        ? 'feather'
        : topicId === 'mapa-quemado'
        ? 'map'
        : topicId === 'llave-oxidada'
        ? 'key'
        : imageId === 'tale-feather'
        ? 'feather'
        : imageId === 'tale-map'
        ? 'map'
        : 'key';

    if (taleTheme === 'feather') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 via-amber-50 to-parchment-100"
          role="img"
          aria-label="Cuento de fantasía encuadernado inspirado en la pluma dorada para la Biblioteca de Fantasía"
        >
          {/* Portada del cuento encuadernado */}
          <rect x="28" y="42" width="152" height="114" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="28" y="42" width="18" height="114" rx="4" fill="#0369A1" />
          <path d="M90 112 Q110 68 142 60 Q128 92 94 114 Z" fill="#FDE047" stroke="#D97706" strokeWidth="2" />
          <line x1="82" y1="120" x2="136" y2="66" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          <text x="112" y="138" fontSize="8" fontWeight="700" textAnchor="middle" fill="#075985">
            LA PLUMA DORADA
          </text>
          {/* Ficha de préstamo Biblioteca de Fantasía */}
          <rect x="200" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <rect x="214" y="54" width="146" height="16" rx="4" fill="#E0F2FE" />
          <text x="287" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            INICIO · NUDO · DESENLACE ✓
          </text>
          <rect x="214" y="78" width="146" height="16" rx="4" fill="#FEF3C7" />
          <text x="287" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            ILUSTRACIÓN COHERENTE ✓
          </text>
          <text x="287" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F172A">
            REVISADO · MIS IMPRESCINDIBLES
          </text>
          <rect x="220" y="124" width="134" height="20" rx="8" fill="#DCFCE7" />
          <text x="287" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            BIBLIOTECA DE FANTASÍA
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#075985">
            SA1 · Aventuras de papel: Libro ilustrado y encuadernado
          </text>
        </svg>
      );
    }

    if (taleTheme === 'map') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-rose-50"
          role="img"
          aria-label="Cuento de fantasía encuadernado inspirado en el mapa quemado para la Biblioteca de Fantasía"
        >
          {/* Portada del cuento */}
          <rect x="28" y="42" width="152" height="114" rx="8" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <rect x="28" y="42" width="18" height="114" rx="4" fill="#92400E" />
          <path d="M68 106 Q92 78 118 94 T152 68" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
          <circle cx="68" cy="106" r="4" fill="#059669" />
          <text x="152" y="72" fontSize="13" fontWeight="900" textAnchor="middle" fill="#DC2626">
            ×
          </text>
          <text x="112" y="138" fontSize="8" fontWeight="700" textAnchor="middle" fill="#92400E">
            EL MAPA QUEMADO
          </text>
          {/* Tarjeta de edición */}
          <rect x="200" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <rect x="214" y="54" width="146" height="16" rx="4" fill="#FEF3C7" />
          <text x="287" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            INICIO · NUDO · DESENLACE ✓
          </text>
          <rect x="214" y="78" width="146" height="16" rx="4" fill="#DCFCE7" />
          <text x="287" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            CALIGRAFÍA Y PORTADA ✓
          </text>
          <text x="287" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F172A">
            CÍRCULO DE CUENTACUENTOS
          </text>
          <rect x="220" y="124" width="134" height="20" rx="8" fill="#FEF3C7" />
          <text x="287" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            BIBLIOTECA DE FANTASÍA
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
            SA1 · Aventuras de papel: Cuento encuadernado de aventura
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-100 to-amber-50"
        role="img"
        aria-label="Cuento de fantasía encuadernado inspirado en la llave oxidada para la Biblioteca de Fantasía"
      >
        {/* Portada del cuento encuadernado */}
        <rect x="28" y="42" width="152" height="114" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
        <rect x="28" y="42" width="18" height="114" rx="4" fill="#4338CA" />
        {/* Llave mágica */}
        <circle cx="88" cy="88" r="14" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
        <circle cx="88" cy="88" r="5" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
        <line x1="102" y1="88" x2="152" y2="88" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="136" y1="88" x2="136" y2="100" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <line x1="147" y1="88" x2="147" y2="98" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
        <text x="112" y="138" fontSize="8" fontWeight="700" textAnchor="middle" fill="#3730A3">
          LA LLAVE OXIDADA
        </text>
        {/* Ficha catálogo Biblioteca de Fantasía */}
        <rect x="200" y="42" width="174" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <rect x="214" y="54" width="146" height="16" rx="4" fill="#E0E7FF" />
        <text x="287" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
          SUJETO · CONCORDANCIA · PUNTO ✓
        </text>
        <rect x="214" y="78" width="146" height="16" rx="4" fill="#FEF3C7" />
        <text x="287" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          PORTADA E ILUSTRACIÓN ✓
        </text>
        <text x="287" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#1E1B4B">
          LISTO PARA PRÉSTAMO EN AULA
        </text>
        <rect x="220" y="124" width="134" height="20" rx="8" fill="#E0E7FF" />
        <text x="287" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
          BIBLIOTECA DE FANTASÍA
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#3730A3">
          SA1 · Aventuras de papel: La Caja de los Mundos
        </text>
      </svg>
    );
  }

  if (imageId === 'radio-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN 5W · TODOS A LA VEZ
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Emisión en Cabina
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: la radio necesita las 5W claras, frases cortas para el oído, guion cronometrado y respeto de turnos.
        </p>
      </div>
    );
  }

  const isRadioTopic =
    topicId === 'noticia-huerto' ||
    topicId === 'noticia-biblioteca' ||
    topicId === 'noticia-patio' ||
    imageId === 'radio-garden' ||
    imageId === 'radio-library' ||
    imageId === 'radio-sports';

  if (isRadioTopic) {
    const radioTheme =
      topicId === 'noticia-biblioteca'
        ? 'library'
        : topicId === 'noticia-patio'
        ? 'sports'
        : topicId === 'noticia-huerto'
        ? 'garden'
        : imageId === 'radio-library'
        ? 'library'
        : imageId === 'radio-sports'
        ? 'sports'
        : 'garden';

    if (radioTheme === 'library') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-parchment-100 to-sky-50"
          role="img"
          aria-label="Estudio de radio escolar emitiendo el podcast sobre la biblioteca y un poema con ritmo"
        >
          {/* Cabina y micrófono */}
          <rect x="26" y="42" width="150" height="114" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <rect x="88" y="56" width="26" height="44" rx="13" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <line x1="94" y1="68" x2="108" y2="68" stroke="#6366F1" strokeWidth="1.5" />
          <line x1="94" y1="76" x2="108" y2="76" stroke="#6366F1" strokeWidth="1.5" />
          <line x1="94" y1="84" x2="108" y2="84" stroke="#6366F1" strokeWidth="1.5" />
          <path d="M80 86 C80 108 122 108 122 86" fill="none" stroke="#4F46E5" strokeWidth="2" />
          <line x1="101" y1="106" x2="101" y2="122" stroke="#4F46E5" strokeWidth="2" />
          <line x1="84" y1="122" x2="118" y2="122" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
          {/* Ondas sonoras */}
          <path d="M64 66 Q56 78 64 90" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
          <path d="M138 66 Q146 78 138 90" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" />
          <rect x="44" y="131" width="114" height="16" rx="8" fill="#E0E7FF" />
          <text x="101" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            EN EL AIRE · 5W + POEMA
          </text>
          {/* Guion con código de color */}
          <rect x="196" y="42" width="178" height="114" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="210" y="54" width="150" height="16" rx="4" fill="#E0F2FE" />
          <text x="285" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            SECCIÓN 1 · NOTICIA BIBLIOTECA
          </text>
          <rect x="210" y="78" width="150" height="16" rx="4" fill="#FEF3C7" />
          <text x="285" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            SECCIÓN 2 · POEMA CON RITMO
          </text>
          <text x="285" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#1E3A8A">
            LOCUTOR · TÉCNICO · EDITOR
          </text>
          <rect x="218" y="124" width="134" height="20" rx="8" fill="#DBEAFE" />
          <text x="285" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#1D4ED8">
            RECREO DE LAS ONDAS ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#3730A3">
            SA2 · La radio de nuestra clase: Biblioteca y libros en ondas
          </text>
        </svg>
      );
    }

    if (radioTheme === 'sports') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-teal-50"
          role="img"
          aria-label="Estudio de radio escolar emitiendo el podcast sobre el torneo cooperativo del patio"
        >
          {/* Cabina y micrófono */}
          <rect x="26" y="42" width="150" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <rect x="88" y="56" width="26" height="44" rx="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <line x1="94" y1="68" x2="108" y2="68" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="94" y1="76" x2="108" y2="76" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="94" y1="84" x2="108" y2="84" stroke="#F59E0B" strokeWidth="1.5" />
          <path d="M80 86 C80 108 122 108 122 86" fill="none" stroke="#D97706" strokeWidth="2" />
          <line x1="101" y1="106" x2="101" y2="122" stroke="#D97706" strokeWidth="2" />
          <line x1="84" y1="122" x2="118" y2="122" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M64 66 Q56 78 64 90" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          <path d="M138 66 Q146 78 138 90" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          <rect x="44" y="131" width="114" height="16" rx="8" fill="#FEF3C7" />
          <text x="101" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            PAUSAS Y TURNOS ✓
          </text>
          {/* Guion con código de color */}
          <rect x="196" y="42" width="178" height="114" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <rect x="210" y="54" width="150" height="16" rx="4" fill="#CCFBF1" />
          <text x="285" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            NOTICIA · TORNEO DEL PATIO
          </text>
          <rect x="210" y="78" width="150" height="16" rx="4" fill="#FEF3C7" />
          <text x="285" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            POEMA · JUEGO EN EQUIPO
          </text>
          <text x="285" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F766E">
            «Y» SUMA · «PERO» CONTRASTA
          </text>
          <rect x="218" y="124" width="134" height="20" rx="8" fill="#CCFBF1" />
          <text x="285" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            RECREO DE LAS ONDAS ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
            SA2 · La radio de nuestra clase: Deporte y convivencia
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-parchment-100 to-amber-50"
        role="img"
        aria-label="Estudio de radio escolar emitiendo el podcast sobre el huerto del colegio"
      >
        {/* Cabina y micrófono */}
        <rect x="26" y="42" width="150" height="114" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
        <rect x="88" y="56" width="26" height="44" rx="13" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <line x1="94" y1="68" x2="108" y2="68" stroke="#10B981" strokeWidth="1.5" />
        <line x1="94" y1="76" x2="108" y2="76" stroke="#10B981" strokeWidth="1.5" />
        <line x1="94" y1="84" x2="108" y2="84" stroke="#10B981" strokeWidth="1.5" />
        <path d="M80 86 C80 108 122 108 122 86" fill="none" stroke="#059669" strokeWidth="2" />
        <line x1="101" y1="106" x2="101" y2="122" stroke="#059669" strokeWidth="2" />
        <line x1="84" y1="122" x2="118" y2="122" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M64 66 Q56 78 64 90" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <path d="M138 66 Q146 78 138 90" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        <rect x="44" y="131" width="114" height="16" rx="8" fill="#DCFCE7" />
        <text x="101" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          GRABACIÓN EN EQUIPO ✓
        </text>
        {/* Guion con código de color */}
        <rect x="196" y="42" width="178" height="114" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <rect x="210" y="54" width="150" height="16" rx="4" fill="#DCFCE7" />
        <text x="285" y="65" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          NOTICIA · HUERTO ESCOLAR (5W)
        </text>
        <rect x="210" y="78" width="150" height="16" rx="4" fill="#FEF3C7" />
        <text x="285" y="89" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          POEMA · SEMILLAS Y LLUVIA
        </text>
        <text x="285" y="114" fontSize="8" fontWeight="700" textAnchor="middle" fill="#065F46">
          GUION CRONOMETRADO · 2 MIN
        </text>
        <rect x="218" y="124" width="134" height="20" rx="8" fill="#FEF3C7" />
        <text x="285" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          RECREO DE LAS ONDAS ✓
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
          SA2 · La radio de nuestra clase: Noticia del huerto escolar
        </text>
      </svg>
    );
  }

  if (imageId === 'diary-checklist') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          LISTA DE TAREAS · SIN EMOCIÓN
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Diario Personal
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: un diario cuenta cómo te sentiste y por qué, con fecha, márgenes limpios y letra legible.
        </p>
      </div>
    );
  }

  const isDiaryTopic =
    topicId === 'dia-orgullo' ||
    topicId === 'tarde-nervios' ||
    topicId === 'recreo-amistad' ||
    imageId === 'diary-pride' ||
    imageId === 'diary-relief' ||
    imageId === 'diary-friendship';

  if (isDiaryTopic) {
    const diaryTheme =
      topicId === 'tarde-nervios'
        ? 'relief'
        : topicId === 'recreo-amistad'
        ? 'friendship'
        : topicId === 'dia-orgullo'
        ? 'pride'
        : imageId === 'diary-relief'
        ? 'relief'
        : imageId === 'diary-friendship'
        ? 'friendship'
        : 'pride';

    if (diaryTheme === 'relief') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 via-parchment-100 to-teal-50"
          role="img"
          aria-label="Página cuidada de diario personal sobre nervios y alivio guardada como Cápsula de Memoria"
        >
          {/* Cuaderno abierto */}
          <rect x="26" y="42" width="170" height="114" rx="8" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="2" />
          <line x1="48" y1="42" x2="48" y2="156" stroke="#FCA5A5" strokeWidth="1.5" />
          <text x="56" y="61" fontSize="8" fontWeight="700" fill="#0369A1">
            Martes · Querido diario,
          </text>
          <line x1="56" y1="74" x2="182" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="90" x2="176" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="106" x2="180" y2="106" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="122" x2="162" y2="122" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="56" y="132" width="118" height="15" rx="7" fill="#E0F2FE" />
          <text x="115" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#075985">
            PORQUE + ENTONCES ✓
          </text>
          {/* Sol saliendo tras nube + Cápsula */}
          <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <circle cx="316" cy="76" r="14" fill="#FDE047" />
          <ellipse cx="292" cy="84" rx="22" ry="11" fill="#E2E8F0" />
          <text x="296" y="114" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            NERVIOS → ALIVIO
          </text>
          <rect x="236" y="124" width="120" height="20" rx="8" fill="#CCFBF1" />
          <text x="296" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            CÁPSULA DE MEMORIA
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#075985">
            SA3 · El diario de mis ideas: Calma, márgenes y alivio
          </text>
        </svg>
      );
    }

    if (diaryTheme === 'friendship') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-rose-200 bg-gradient-to-b from-rose-50 via-amber-50 to-parchment-100"
          role="img"
          aria-label="Página cuidada de diario personal sobre gratitud y amistad en el Círculo de Confianza"
        >
          {/* Cuaderno abierto */}
          <rect x="26" y="42" width="170" height="114" rx="8" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="2" />
          <line x1="48" y1="42" x2="48" y2="156" stroke="#FDA4AF" strokeWidth="1.5" />
          <text x="56" y="61" fontSize="8" fontWeight="700" fill="#9F1239">
            Jueves · Querido diario,
          </text>
          <line x1="56" y1="74" x2="182" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="90" x2="174" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="106" x2="180" y2="106" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="122" x2="160" y2="122" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="56" y="132" width="124" height="15" rx="7" fill="#FFE4E6" />
          <text x="118" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#9F1239">
            LETRA LEGIBLE Y LIMPIA ✓
          </text>
          {/* Tarjeta Círculo de Confianza */}
          <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="296" cy="78" r="20" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="296" y="84" fontSize="16" textAnchor="middle">
            💛
          </text>
          <text x="296" y="114" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            GRATITUD Y AMISTAD
          </text>
          <rect x="234" y="124" width="124" height="20" rx="8" fill="#FEF3C7" />
          <text x="296" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            CÍRCULO DE CONFIANZA
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#9F1239">
            SA3 · El diario de mis ideas: Escucha y respeto en el aula
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-emerald-50"
        role="img"
        aria-label="Página cuidada de diario personal sobre un reto superado guardada como Cápsula de Memoria"
      >
        {/* Cuaderno abierto con margen limpio */}
        <rect x="26" y="42" width="170" height="114" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <line x1="48" y1="42" x2="48" y2="156" stroke="#FCA5A5" strokeWidth="1.5" />
        <text x="56" y="61" fontSize="8" fontWeight="700" fill="#92400E">
          Lunes · Querido diario,
        </text>
        <line x1="56" y1="74" x2="182" y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="56" y1="90" x2="176" y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="56" y1="106" x2="180" y2="106" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="56" y1="122" x2="164" y2="122" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="56" y="132" width="122" height="15" rx="7" fill="#FEF3C7" />
        <text x="117" y="142" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          MÁRGENES Y CALIGRAFÍA ✓
        </text>
        {/* Cápsula de Memoria */}
        <rect x="218" y="42" width="156" height="114" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
        <polygon points="296,56 301,69 315,70 304,79 307,93 296,86 285,93 288,79 277,70 291,69" fill="#FACC15" stroke="#D97706" strokeWidth="1.5" />
        <text x="296" y="114" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#065F46">
          ORGULLO E ILUSIÓN
        </text>
        <rect x="234" y="124" width="124" height="20" rx="8" fill="#DCFCE7" />
        <text x="296" y="137" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
          CÁPSULA DE MEMORIA
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA3 · El diario de mis ideas: Entrada final en cuaderno
        </text>
      </svg>
    );
  }

  if (imageId === 'bookclub-nospoiler') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN OPINIÓN · FINAL DESTRIPADO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Club de Críticos
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: revisa mayúsculas, puntos y sinónimos, deja intriga sin destripar el final y añade un motivo.
        </p>
      </div>
    );
  }

  const isBookClubTopic =
    topicId === 'dragon-biblioteca' ||
    topicId === 'detective-recreo' ||
    topicId === 'isla-tortugas' ||
    imageId === 'bookclub-dragon' ||
    imageId === 'bookclub-detective' ||
    imageId === 'bookclub-turtle';

  if (isBookClubTopic) {
    const clubTheme =
      topicId === 'detective-recreo'
        ? 'detective'
        : topicId === 'isla-tortugas'
        ? 'turtle'
        : topicId === 'dragon-biblioteca'
        ? 'dragon'
        : imageId === 'bookclub-detective'
        ? 'detective'
        : imageId === 'bookclub-turtle'
        ? 'turtle'
        : 'dragon';

    if (clubTheme === 'detective') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-amber-50 via-indigo-50 to-slate-100"
          role="img"
          aria-label="Ficha literaria del Mural de los Sabios para libro de misterio"
        >
          {/* Portada del libro */}
          <rect x="28" y="46" width="106" height="108" rx="8" fill="#312E81" stroke="#1E1B4B" strokeWidth="2" />
          <rect x="38" y="46" width="8" height="108" fill="#4338CA" />
          {/* Lupa */}
          <circle cx="84" cy="88" r="16" fill="#E0E7FF" stroke="#FDE047" strokeWidth="3" />
          <line x1="96" y1="100" x2="108" y2="112" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
          <text x="84" y="130" fontSize="8" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
            EL RELOJ PARADO
          </text>
          <text x="84" y="143" fontSize="8" textAnchor="middle" fill="#FDE047">
            ★★★★★
          </text>
          {/* Ficha del Mural */}
          <rect x="156" y="46" width="216" height="108" rx="10" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
          <text x="170" y="67" fontSize="9.5" fontWeight="700" fill="#312E81">
            MURAL DE LOS SABIOS · 3.º
          </text>
          <rect x="170" y="76" width="130" height="7" rx="3" fill="#C7D2FE" />
          <rect x="170" y="90" width="116" height="7" rx="3" fill="#E2E8F0" />
          <rect x="170" y="104" width="124" height="7" rx="3" fill="#E2E8F0" />
          <rect x="170" y="122" width="112" height="18" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
          <text x="226" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            RESERVADO EN LA GALA
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#312E81">
            SA8 · Ficha Literaria: Nora y el misterio del reloj parado
          </text>
        </svg>
      );
    }

    if (clubTheme === 'turtle') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-sky-100 via-teal-50 to-emerald-100"
          role="img"
          aria-label="Ficha literaria del Mural de los Sabios sobre el viaje de la tortuga azul"
        >
          {/* Portada del libro */}
          <rect x="28" y="46" width="106" height="108" rx="8" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
          <rect x="38" y="46" width="8" height="108" fill="#14B8A6" />
          {/* Tortuga estilizada */}
          <ellipse cx="86" cy="90" rx="20" ry="14" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2" />
          <circle cx="110" cy="88" r="6" fill="#BAE6FD" />
          <text x="86" y="128" fontSize="8" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
            LA TORTUGA AZUL
          </text>
          <text x="86" y="142" fontSize="8" textAnchor="middle" fill="#FDE047">
            ★★★★★
          </text>
          {/* Ficha del Mural */}
          <rect x="156" y="46" width="216" height="108" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="170" y="67" fontSize="9.5" fontWeight="700" fill="#115E59">
            MURAL DE LOS SABIOS · 3.º
          </text>
          <rect x="170" y="76" width="136" height="7" rx="3" fill="#99F6E4" />
          <rect x="170" y="90" width="122" height="7" rx="3" fill="#E2E8F0" />
          <rect x="170" y="104" width="128" height="7" rx="3" fill="#E2E8F0" />
          <rect x="170" y="122" width="126" height="18" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1" />
          <text x="233" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            CONECTORES + SINÓNIMOS ✓
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F766E">
            SA8 · Ficha Literaria: El viaje de la pequeña tortuga azul
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-orange-50 to-parchment-100"
        role="img"
        aria-label="Ficha literaria del Mural de los Sabios para El dragón que escondía cuentos"
      >
        {/* Portada del libro */}
        <rect x="28" y="46" width="106" height="108" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="2" />
        <rect x="38" y="46" width="8" height="108" fill="#D97706" />
        {/* Libro abierto mágico */}
        <path d="M62 88 Q84 74 106 88 L106 106 Q84 94 62 106 Z" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
        <line x1="84" y1="81" x2="84" y2="100" stroke="#D97706" strokeWidth="1.5" />
        <circle cx="84" cy="68" r="4" fill="#FDE047" />
        <text x="84" y="128" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
          EL DRAGÓN DE CUENTOS
        </text>
        <text x="84" y="142" fontSize="8" textAnchor="middle" fill="#FDE047">
          ★★★★★
        </text>
        {/* Ficha del Mural */}
        <rect x="156" y="46" width="216" height="108" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <text x="170" y="67" fontSize="9.5" fontWeight="700" fill="#92400E">
          MURAL DE LOS SABIOS · 3.º
        </text>
        <rect x="170" y="76" width="134" height="7" rx="3" fill="#FDE68A" />
        <rect x="170" y="90" width="118" height="7" rx="3" fill="#E2E8F0" />
        <rect x="170" y="104" width="128" height="7" rx="3" fill="#E2E8F0" />
        <rect x="170" y="122" width="132" height="18" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
        <text x="236" y="134" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          TARJETA DE RESERVA LISTA ✓
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA8 · Ficha Literaria: El dragón que escondía cuentos
        </text>
      </svg>
    );
  }

  if (imageId === 'aid-noisy-design') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          DISEÑO QUE TAPA EL POEMA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Diseño Multimodal · Falta calma
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: en un poema-tirita la estética debe transmitir serenidad y acompañar tus versos, nunca distraer ni tapar la emoción.
        </p>
      </div>
    );
  }

  if (imageId === 'report-copyright-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          IMAGEN CON DERECHOS · SIN CITA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Ética Informativa · Derechos de autor
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: en un reportaje riguroso usa solo banco de imágenes libres y cita siempre autoría, licencia y fuentes contrastadas.
        </p>
      </div>
    );
  }

  if (imageId === 'maze-broken-link') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          ENLACE ROTO · UN SOLO CAMINO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Narrativa Digital · Camino incoherente
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: comprueba que cada hipervínculo lleve al nudo correcto, que cada decisión cambie el final y usa solo imágenes libres.
        </p>
      </div>
    );
  }

  if (imageId === 'interview-closed-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          REGISTRO INADECUADO · SIN ESCUCHA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Plató · Pregunta cerrada o falta de escucha
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: ajusta el registro al destinatario, usa preguntas abiertas y corteses, escucha de verdad y repregunta sobre lo que te cuentan.
        </p>
      </div>
    );
  }

  if (imageId === 'gallery-flat-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          PERSONAJE PLANO · SIN EVOLUCIÓN
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de la Galería · Imágenes desconectadas
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: en la «Galería de Transformaciones» cada imagen debe ilustrar un paso real (antes → suceso → después) con adjetivos precisos.
        </p>
      </div>
    );
  }

  if (imageId === 'click-bias-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SESGO ICÓNICO · IMAGEN EXCLUYENTE
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de la Lupa del Icono · Revisa la inclusión
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: un icono con estereotipos discrimina y una imagen solo decorativa no dialoga con el microrrelato. Elige iconos inclusivos que completen la historia.
        </p>
      </div>
    );
  }

  if (imageId === 'rhythm-forced-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN ILUSTRACIÓN · RIMA FORZADA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Taller de Orfebres · Cuida la emoción
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: la rima debe encajar con lo que quieres sentir y decir, y tu ilustración debe dialogar con la emoción de tus dos estrofas.
        </p>
      </div>
    );
  }

  const isRhythmTopic =
    topicId === 'lluvia-ventana' ||
    topicId === 'recreo-risa' ||
    topicId === 'estrella-noche' ||
    imageId === 'rhythm-rain' ||
    imageId === 'rhythm-playground' ||
    imageId === 'rhythm-star';

  if (isRhythmTopic) {
    const rhythmTheme =
      topicId === 'recreo-risa'
        ? 'playground'
        : topicId === 'estrella-noche'
        ? 'star'
        : topicId === 'lluvia-ventana'
        ? 'rain'
        : imageId === 'rhythm-playground'
        ? 'playground'
        : imageId === 'rhythm-star'
        ? 'star'
        : 'rain';

    if (rhythmTheme === 'playground') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-yellow-50 to-emerald-50"
          role="img"
          aria-label="Lámina poética ilustrada de 3.º de Primaria sobre El patio lleno de risas para El Recital de las Voces"
        >
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="54" cy="70" r="14" fill="#FDE047" />
          <circle cx="98" cy="100" r="18" fill="#10B981" opacity="0.25" />
          <circle cx="98" cy="100" r="11" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <path d="M36 122 Q64 108 92 122 T138 118" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#92400E">
            RITMO + ALEGRÍA · 3.º
          </text>
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#B45309">
            EL RECITAL DE LAS VOCES · 3.º SA7
          </text>
          <text x="176" y="74" fontSize="7.4" fontStyle="italic" fill="#334155">
            ¡Aquí saltamos alegremente al sol,
          </text>
          <text x="176" y="88" fontSize="7.4" fontStyle="italic" fill="#334155">
            cerca del patio suena nuestra canción!
          </text>
          <text x="176" y="102" fontSize="7.4" fontStyle="italic" fill="#334155">
            ¿Escuchas cómo ríe nuestro balón?
          </text>
          <rect x="176" y="124" width="196" height="22" rx="6" fill="#FEF3C7" />
          <text x="274" y="138" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            2 ESTROFAS · RIMA · ADVERBIOS · ¡! ¿?
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
            3.º SA7 · Antología poética: El patio lleno de risas
          </text>
        </svg>
      );
    }

    if (rhythmTheme === 'star') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-slate-900 via-indigo-950 to-sky-900"
          role="img"
          aria-label="Lámina poética ilustrada de 3.º de Primaria sobre La estrella que me escucha para El Recital de las Voces"
        >
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#0F172A" stroke="#818CF8" strokeWidth="1.6" />
          <polygon points="83,56 89,73 107,74 93,85 98,103 83,93 68,103 73,85 59,74 77,73" fill="#FDE047" />
          <circle cx="42" cy="64" r="2.5" fill="#E0E7FF" />
          <circle cx="122" cy="112" r="2.5" fill="#E0E7FF" />
          <circle cx="48" cy="118" r="2" fill="#BAE6FD" />
          <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#E0E7FF">
            CALMA + ASOMBRO · 3.º
          </text>
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#4338CA">
            EL RECITAL DE LAS VOCES · 3.º SA7
          </text>
          <text x="176" y="74" fontSize="7.4" fontStyle="italic" fill="#334155">
            Allá arriba brillas suavemente tú,
          </text>
          <text x="176" y="88" fontSize="7.4" fontStyle="italic" fill="#334155">
            ¿guardas mis secretos en tu cielo azul?
          </text>
          <text x="176" y="102" fontSize="7.4" fontStyle="italic" fill="#334155">
            ¡Yo te canto despacio bajo tu luz!
          </text>
          <rect x="176" y="124" width="196" height="22" rx="6" fill="#E0E7FF" />
          <text x="274" y="138" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
            VOZ POÉTICA · RIMA ASONANTE · RECITADO
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#E0E7FF">
            3.º SA7 · Antología poética: La estrella que me escucha
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-sky-300 bg-gradient-to-b from-sky-50 via-teal-50 to-indigo-50"
        role="img"
        aria-label="Lámina poética ilustrada de 3.º de Primaria sobre La lluvia en mi ventana para El Recital de las Voces"
      >
        <rect x="16" y="38" width="134" height="122" rx="12" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
        {/* Ventana con gotas */}
        <rect x="44" y="54" width="78" height="72" rx="6" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
        <line x1="83" y1="54" x2="83" y2="126" stroke="#0369A1" strokeWidth="1.8" />
        <line x1="44" y1="90" x2="122" y2="90" stroke="#0369A1" strokeWidth="1.8" />
        <circle cx="62" cy="70" r="3.5" fill="#0284C7" />
        <circle cx="102" cy="76" r="3.5" fill="#0284C7" />
        <circle cx="66" cy="108" r="3.5" fill="#0284C7" />
        <circle cx="100" cy="106" r="3.5" fill="#0284C7" />
        <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#0369A1">
          MÚSICA DE GOTAS · 3.º
        </text>
        <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
        <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0369A1">
          EL RECITAL DE LAS VOCES · 3.º SA7
        </text>
        <text x="176" y="74" fontSize="7.4" fontStyle="italic" fill="#334155">
          Fuera cae la lluvia muy suavemente,
        </text>
        <text x="176" y="88" fontSize="7.4" fontStyle="italic" fill="#334155">
          ¡qué tambor tan dulce sobre el cristal!
        </text>
        <text x="176" y="102" fontSize="7.4" fontStyle="italic" fill="#334155">
          ¿Oyes cómo canta cerca el vendaval?
        </text>
        <rect x="176" y="124" width="196" height="22" rx="6" fill="#E0F2FE" />
        <text x="274" y="138" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#0C4A6E">
          RIMA CONSONANTE · ADVERBIOS · ANTOLOGÍA
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#0C4A6E">
          3.º SA7 · Antología poética: La lluvia en mi ventana
        </text>
      </svg>
    );
  }

  const isClickTopic =
    topicId === 'reloj-recreo' ||
    topicId === 'bicicleta-viajera' ||
    topicId === 'llave-biblioteca' ||
    imageId === 'click-recess' ||
    imageId === 'click-bicycle' ||
    imageId === 'click-library';

  if (isClickTopic) {
    const clickTheme =
      topicId === 'bicicleta-viajera'
        ? 'bicycle'
        : topicId === 'llave-biblioteca'
        ? 'library'
        : topicId === 'reloj-recreo'
        ? 'recess'
        : imageId === 'click-bicycle'
        ? 'bicycle'
        : imageId === 'click-library'
        ? 'library'
        : 'recess';

    if (clickTheme === 'bicycle') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-300 bg-gradient-to-b from-sky-50 via-teal-50 to-amber-50"
          role="img"
          aria-label="Infografía inclusiva Relatos en un Click sobre La bicicleta sin mapa con elipsis e icono complementario"
        >
          {/* Ilustración bicicleta + horizonte */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.8" />
          <circle cx="52" cy="112" r="16" fill="none" stroke="#0F766E" strokeWidth="2.5" />
          <circle cx="112" cy="112" r="16" fill="none" stroke="#0F766E" strokeWidth="2.5" />
          <path d="M52 112 L78 88 L112 112 M78 88 L98 88 L112 112 M78 88 L74 78" fill="none" stroke="#14B8A6" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="118" cy="60" r="10" fill="#FDE047" />
          <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#115E59">
            IMAGEN QUE COMPLETA
          </text>
          {/* Infografía microrrelato + QR */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0F766E">
            RELATOS EN UN CLICK · 4.º SA9
          </text>
          <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
            «La bicicleta sin mapa»
          </text>
          <text x="176" y="87" fontSize="7" fontStyle="italic" fill="#334155">
            Soltó el manillar y eligió el sendero nuevo.
          </text>
          <text x="176" y="99" fontSize="7" fontStyle="italic" fill="#334155">
            El mapa sobraba: la brújula era la curiosidad.
          </text>
          <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#CCFBF1" />
          <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
            ELIPSIS + ICONO INCLUSIVO + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#115E59">
            4.º SA9 · Infografía «Relatos en un Click»: La bicicleta sin mapa
          </text>
        </svg>
      );
    }

    if (clickTheme === 'library') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-indigo-50 via-purple-50 to-amber-50"
          role="img"
          aria-label="Infografía inclusiva Relatos en un Click sobre La llave olvidada en la biblioteca con pista visual y QR"
        >
          {/* Libro abierto y llave misteriosa */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
          <path d="M32 108 Q58 96 83 108 Q108 96 134 108 V72 Q108 60 83 72 Q58 60 32 72 Z" fill="#FFFFFF" stroke="#4338CA" strokeWidth="1.8" />
          <line x1="83" y1="72" x2="83" y2="108" stroke="#6366F1" strokeWidth="1.5" />
          <circle cx="83" cy="124" r="7" fill="none" stroke="#D97706" strokeWidth="2.5" />
          <line x1="90" y1="124" x2="108" y2="124" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#3730A3">
            PISTA VISUAL + ELIPSIS
          </text>
          {/* Tarjeta microrrelato + QR */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#4338CA">
            RELATOS EN UN CLICK · 4.º SA9
          </text>
          <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
            «La llave olvidada en la biblioteca»
          </text>
          <text x="176" y="87" fontSize="7" fontStyle="italic" fill="#334155">
            Abrió el volumen polvoriento y cayó una llave.
          </text>
          <text x="176" y="99" fontSize="7" fontStyle="italic" fill="#334155">
            No abría puertas: abría otro lector en ella.
          </text>
          <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#E0E7FF" />
          <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#3730A3">
            TEXTO-IMAGEN + INCLUSIÓN + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#3730A3">
            4.º SA9 · Infografía «Relatos en un Click»: La llave de la biblioteca
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-emerald-50"
        role="img"
        aria-label="Infografía inclusiva Relatos en un Click sobre El último minuto del recreo con figuras diversas y QR"
      >
        {/* Icono inclusivo diverso de juego compartido */}
        <rect x="16" y="38" width="134" height="122" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="52" cy="76" r="10" fill="#0D9488" />
        <path d="M40 108 Q52 92 64 108" fill="#0D9488" />
        <circle cx="84" cy="74" r="10" fill="#F59E0B" />
        <path d="M72 108 Q84 90 96 108" fill="#F59E0B" />
        <circle cx="114" cy="78" r="9.5" fill="#6366F1" />
        <circle cx="114" cy="108" r="11" fill="none" stroke="#4F46E5" strokeWidth="2.5" />
        <text x="83" y="148" fontSize="6.9" fontWeight="700" textAnchor="middle" fill="#92400E">
          ICONO INCLUSIVO · SIN SESGO
        </text>
        {/* Tarjeta microrrelato + QR */}
        <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
        <text x="176" y="55" fontSize="8" fontWeight="700" fill="#B45309">
          RELATOS EN UN CLICK · 4.º SA9
        </text>
        <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
          «El último minuto del recreo»
        </text>
        <text x="176" y="87" fontSize="7" fontStyle="italic" fill="#334155">
          Faltaba un minuto y el balón rodó a la esquina.
        </text>
        <text x="176" y="99" fontSize="7" fontStyle="italic" fill="#334155">
          Al pasárselo a todos, el partido empezó de verdad.
        </text>
        <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
        <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
        <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
        <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
        <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
        <rect x="176" y="128" width="146" height="18" rx="5" fill="#FEF3C7" />
        <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          SÍNTESIS + ICONO INCLUSIVO + QR
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
          4.º SA9 · Infografía «Relatos en un Click»: El último minuto
        </text>
      </svg>
    );
  }

  const isGalleryTopic =
    topicId === 'leo-tormenta' ||
    topicId === 'nora-vecindario' ||
    topicId === 'bruno-escenario' ||
    imageId === 'gallery-lighthouse' ||
    imageId === 'gallery-garden' ||
    imageId === 'gallery-stage';

  if (isGalleryTopic) {
    const galleryTheme =
      topicId === 'nora-vecindario'
        ? 'garden'
        : topicId === 'bruno-escenario'
        ? 'stage'
        : topicId === 'leo-tormenta'
        ? 'lighthouse'
        : imageId === 'gallery-garden'
        ? 'garden'
        : imageId === 'gallery-stage'
        ? 'stage'
        : 'lighthouse';

    if (galleryTheme === 'garden') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-300 bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50"
          role="img"
          aria-label="Mural Galería de Transformaciones de Nora: antes desconfiada, suceso de la granizada en el huerto y después acogedora"
        >
          <text x="16" y="23" fontSize="10.2" fontWeight="700" fill="#065F46">
            4.º SA8 · Galería de Transformaciones: Evolución de Nora
          </text>
          {/* Panel 1: ANTES */}
          <rect x="14" y="36" width="114" height="126" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="22" y="43" width="98" height="16" rx="4" fill="#E2E8F0" />
          <text x="71" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#334155">
            AL PRINCIPIO (ANTES)
          </text>
          <circle cx="71" cy="86" r="18" fill="#CBD5E1" />
          <path d="M64 90 Q71 84 78 90" fill="none" stroke="#475569" strokeWidth="2" />
          <text x="71" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#334155">
            Desconfiada · retraída
          </text>
          <text x="71" y="133" fontSize="6.6" textAnchor="middle" fill="#64748B">
            Evita mirar a sus vecinos
          </text>
          <text x="71" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#64748B">
            Acción: cierra la verja
          </text>
          {/* Flecha 1 */}
          <path d="M131 98 H141 M137 94 L142 98 L137 102" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          {/* Panel 2: SUCESO */}
          <rect x="145" y="36" width="110" height="126" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="153" y="43" width="94" height="16" rx="4" fill="#FEF3C7" />
          <text x="200" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            SIN EMBARGO (SUCESO)
          </text>
          <circle cx="200" cy="84" r="17" fill="#FDE68A" />
          <path d="M192 84 L200 74 L208 84 M200 74 V95" fill="none" stroke="#B45309" strokeWidth="2" />
          <text x="200" y="118" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            Granizada en el huerto
          </text>
          <text x="200" y="131" fontSize="6.6" textAnchor="middle" fill="#78350F">
            Protege los brotes junto
          </text>
          <text x="200" y="143" fontSize="6.6" textAnchor="middle" fill="#78350F">
            a dos vecinas del patio
          </text>
          {/* Flecha 2 */}
          <path d="M258 98 H268 M264 94 L269 98 L264 102" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          {/* Panel 3: DESPUÉS */}
          <rect x="272" y="36" width="114" height="126" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <rect x="280" y="43" width="98" height="16" rx="4" fill="#D1FAE5" />
          <text x="329" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#065F46">
            FINALMENTE (DESPUÉS)
          </text>
          <circle cx="329" cy="86" r="18" fill="#6EE7B7" />
          <path d="M321 86 Q329 94 337 86" fill="none" stroke="#065F46" strokeWidth="2" />
          <text x="329" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#065F46">
            Acogedora · colaborativa
          </text>
          <text x="329" y="133" fontSize="6.6" textAnchor="middle" fill="#047857">
            Comparte semillas y risa
          </text>
          <text x="329" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#065F46">
            MURAL + QR · CC BY
          </text>
        </svg>
      );
    }

    if (galleryTheme === 'stage') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-rose-300 bg-gradient-to-b from-rose-50 via-amber-50 to-indigo-50"
          role="img"
          aria-label="Mural Galería de Transformaciones de Bruno: antes arrogante, suceso de perder la voz en el ensayo y después empático"
        >
          <text x="16" y="23" fontSize="10.2" fontWeight="700" fill="#9F1239">
            4.º SA8 · Galería de Transformaciones: Evolución de Bruno
          </text>
          {/* Panel 1 */}
          <rect x="14" y="36" width="114" height="126" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <rect x="22" y="43" width="98" height="16" rx="4" fill="#FFE4E6" />
          <text x="71" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#9F1239">
            AL PRINCIPIO (ANTES)
          </text>
          <polygon points="71,67 77,80 91,82 81,91 83,104 71,97 59,104 61,91 51,82 65,80" fill="#FDA4AF" stroke="#BE123C" strokeWidth="1.3" />
          <text x="71" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#881337">
            Arrogante · impaciente
          </text>
          <text x="71" y="133" fontSize="6.6" textAnchor="middle" fill="#64748B">
            Interrumpe a su elenco
          </text>
          <text x="71" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#64748B">
            Solo busca el foco
          </text>
          <path d="M131 98 H141 M137 94 L142 98 L137 102" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          {/* Panel 2 */}
          <rect x="145" y="36" width="110" height="126" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="153" y="43" width="94" height="16" rx="4" fill="#FEF3C7" />
          <text x="200" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            SIN EMBARGO (SUCESO)
          </text>
          <circle cx="200" cy="84" r="17" fill="#FDE68A" />
          <line x1="191" y1="84" x2="209" y2="84" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
          <text x="200" y="118" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            Se queda afónico
          </text>
          <text x="200" y="131" fontSize="6.6" textAnchor="middle" fill="#78350F">
            Aprende a escuchar al
          </text>
          <text x="200" y="143" fontSize="6.6" textAnchor="middle" fill="#78350F">
            equipo desde bambalinas
          </text>
          <path d="M258 98 H268 M264 94 L269 98 L264 102" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          {/* Panel 3 */}
          <rect x="272" y="36" width="114" height="126" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
          <rect x="280" y="43" width="98" height="16" rx="4" fill="#E0E7FF" />
          <text x="329" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
            FINALMENTE (DESPUÉS)
          </text>
          <circle cx="318" cy="86" r="11" fill="#818CF8" />
          <circle cx="340" cy="86" r="11" fill="#6366F1" />
          <text x="329" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#312E81">
            Humilde · empático
          </text>
          <text x="329" y="133" fontSize="6.6" textAnchor="middle" fill="#4338CA">
            Cede el aplauso al grupo
          </text>
          <text x="329" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            MURAL + QR · CC BY
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-sky-50 via-indigo-50 to-amber-50"
        role="img"
        aria-label="Mural Galería de Transformaciones de Leo: antes temeroso, suceso de la tormenta en el faro y después resuelto"
      >
        <text x="16" y="23" fontSize="10.2" fontWeight="700" fill="#1E3A8A">
          4.º SA8 · Galería de Transformaciones: Evolución de Leo
        </text>
        {/* Panel 1 */}
        <rect x="14" y="36" width="114" height="126" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
        <rect x="22" y="43" width="98" height="16" rx="4" fill="#E0F2FE" />
        <text x="71" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#0369A1">
          AL PRINCIPIO (ANTES)
        </text>
        <circle cx="71" cy="85" r="17" fill="#BAE6FD" />
        <path d="M62 91 Q71 85 80 91" fill="none" stroke="#0369A1" strokeWidth="2" />
        <text x="71" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#0C4A6E">
          Temeroso · inseguro
        </text>
        <text x="71" y="133" fontSize="6.6" textAnchor="middle" fill="#64748B">
          No se atreve a subir
        </text>
        <text x="71" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#64748B">
          la escalera del faro
        </text>
        <path d="M131 98 H141 M137 94 L142 98 L137 102" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
        {/* Panel 2 */}
        <rect x="145" y="36" width="110" height="126" rx="10" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
        <rect x="153" y="43" width="94" height="16" rx="4" fill="#FEF3C7" />
        <text x="200" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
          SIN EMBARGO (SUCESO)
        </text>
        <polygon points="202,68 192,86 201,86 196,102 210,82 200,82" fill="#F59E0B" />
        <text x="200" y="118" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
          Apagón en la tormenta
        </text>
        <text x="200" y="131" fontSize="6.6" textAnchor="middle" fill="#78350F">
          Sube a activar la lente
        </text>
        <text x="200" y="143" fontSize="6.6" textAnchor="middle" fill="#78350F">
          para guiar al barco
        </text>
        <path d="M258 98 H268 M264 94 L269 98 L264 102" fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />
        {/* Panel 3 */}
        <rect x="272" y="36" width="114" height="126" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
        <rect x="280" y="43" width="98" height="16" rx="4" fill="#FEF3C7" />
        <text x="329" y="54" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
          FINALMENTE (DESPUÉS)
        </text>
        <circle cx="329" cy="84" r="16" fill="#FDE047" stroke="#D97706" strokeWidth="1.8" />
        <text x="329" y="120" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#312E81">
          Resuelto · confiado
        </text>
        <text x="329" y="133" fontSize="6.6" textAnchor="middle" fill="#4338CA">
          Guía a los nuevos aprendices
        </text>
        <text x="329" y="148" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
          MURAL + QR · CC BY
        </text>
      </svg>
    );
  }

  const isInterviewTopic =
    topicId === 'conserje-cole' ||
    topicId === 'bibliotecaria-barrio' ||
    topicId === 'abuelo-oficio' ||
    imageId === 'interview-janitor' ||
    imageId === 'interview-librarian' ||
    imageId === 'interview-elder';

  if (isInterviewTopic) {
    const interviewTheme =
      topicId === 'bibliotecaria-barrio'
        ? 'librarian'
        : topicId === 'abuelo-oficio'
        ? 'elder'
        : topicId === 'conserje-cole'
        ? 'janitor'
        : imageId === 'interview-librarian'
        ? 'librarian'
        : imageId === 'interview-elder'
        ? 'elder'
        : 'janitor';

    if (interviewTheme === 'librarian') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-indigo-50 via-sky-50 to-amber-50"
          role="img"
          aria-label="Plató de entrevista a la bibliotecaria del barrio con micrófono, guion 6W y Gala de voces"
        >
          {/* Micrófono y estantería */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
          <rect x="30" y="60" width="16" height="58" rx="3" fill="#6366F1" />
          <rect x="49" y="68" width="14" height="50" rx="3" fill="#F59E0B" />
          <rect x="66" y="62" width="15" height="56" rx="3" fill="#10B981" />
          {/* Micrófono de estudio */}
          <rect x="100" y="68" width="22" height="34" rx="11" fill="#1E293B" stroke="#4F46E5" strokeWidth="1.5" />
          <path d="M94 94 A17 17 0 0 0 128 94" fill="none" stroke="#334155" strokeWidth="2" />
          <line x1="111" y1="111" x2="111" y2="124" stroke="#334155" strokeWidth="2.5" />
          <line x1="100" y1="124" x2="122" y2="124" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <text x="83" y="148" fontSize="7" fontWeight="700" textAnchor="middle" fill="#3730A3">
            GALA DE VOCES · PODCAST
          </text>
          {/* Tarjeta de guion y onda sonora */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#4338CA">
            ENTREVISTA 4.º · LA BIBLIOTECARIA
          </text>
          <text x="176" y="72" fontSize="7.2" fontWeight="700" fill="#0F172A">
            Trato de «usted» + pregunta abierta:
          </text>
          <text x="176" y="86" fontSize="7" fontStyle="italic" fill="#334155">
            «¿Qué libro recuerda haber recomendado
          </text>
          <text x="176" y="98" fontSize="7" fontStyle="italic" fill="#334155">
            que cambió a un lector del barrio?»
          </text>
          {/* Ondas de audio */}
          <rect x="176" y="108" width="5" height="12" rx="2" fill="#6366F1" />
          <rect x="185" y="103" width="5" height="22" rx="2" fill="#4F46E5" />
          <rect x="194" y="107" width="5" height="14" rx="2" fill="#818CF8" />
          <rect x="203" y="101" width="5" height="26" rx="2" fill="#4F46E5" />
          <rect x="212" y="106" width="5" height="16" rx="2" fill="#6366F1" />
          <text x="228" y="118" fontSize="7" fontWeight="700" fill="#4338CA">
            Fragmento clave · 01:15
          </text>
          <rect x="176" y="132" width="196" height="18" rx="5" fill="#E0E7FF" />
          <text x="274" y="144" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
            ESCUCHA ACTIVA + REPREGUNTA + CORTESÍA
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#3730A3">
            4.º SA7 · El arte de preguntar: Entrevista a la bibliotecaria
          </text>
        </svg>
      );
    }

    if (interviewTheme === 'elder') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-rose-50"
          role="img"
          aria-label="Plató de entrevista a un familiar mayor con álbum de recuerdos, micrófono y escucha activa"
        >
          {/* Álbum de recuerdos y micrófono */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <rect x="28" y="62" width="56" height="54" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="56" cy="82" r="10" fill="#F59E0B" opacity="0.7" />
          <path d="M40 108 Q56 94 72 108" fill="none" stroke="#92400E" strokeWidth="2" />
          <rect x="98" y="68" width="22" height="34" rx="11" fill="#1E293B" stroke="#D97706" strokeWidth="1.5" />
          <path d="M92 94 A17 17 0 0 0 126 94" fill="none" stroke="#334155" strokeWidth="2" />
          <line x1="109" y1="111" x2="109" y2="124" stroke="#334155" strokeWidth="2.5" />
          <line x1="98" y1="124" x2="120" y2="124" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <text x="83" y="148" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
            MEMORIA VIVA · AUDIO
          </text>
          {/* Tarjeta de guion */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#B45309">
            ENTREVISTA 4.º · FAMILIAR MAYOR
          </text>
          <text x="176" y="72" fontSize="7.2" fontWeight="700" fill="#0F172A">
            Registro cercano respetuoso + abierta:
          </text>
          <text x="176" y="86" fontSize="7" fontStyle="italic" fill="#334155">
            «¿Cómo era un día en tu primer oficio y qué
          </text>
          <text x="176" y="98" fontSize="7" fontStyle="italic" fill="#334155">
            aprendizaje guardas desde entonces?»
          </text>
          <rect x="176" y="108" width="5" height="12" rx="2" fill="#F59E0B" />
          <rect x="185" y="102" width="5" height="24" rx="2" fill="#D97706" />
          <rect x="194" y="106" width="5" height="16" rx="2" fill="#FBBF24" />
          <rect x="203" y="103" width="5" height="22" rx="2" fill="#D97706" />
          <rect x="212" y="108" width="5" height="12" rx="2" fill="#F59E0B" />
          <text x="228" y="118" fontSize="7" fontWeight="700" fill="#B45309">
            Fragmento clave · 01:20
          </text>
          <rect x="176" y="132" width="196" height="18" rx="5" fill="#FEF3C7" />
          <text x="274" y="144" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            ESCUCHA ACTIVA + REPREGUNTA + VÍNCULO
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
            4.º SA7 · El arte de preguntar: Historias de un familiar mayor
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-300 bg-gradient-to-b from-teal-50 via-emerald-50 to-sky-50"
        role="img"
        aria-label="Plató de entrevista al conserje del colegio con llaves, micrófono, guion 6W y Gala de voces"
      >
        {/* Llaves del cole y micrófono */}
        <rect x="16" y="38" width="134" height="122" rx="12" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.8" />
        <circle cx="54" cy="84" r="14" fill="none" stroke="#0F766E" strokeWidth="3" />
        <line x1="68" y1="84" x2="88" y2="84" stroke="#0F766E" strokeWidth="3" strokeLinecap="round" />
        <line x1="78" y1="84" x2="78" y2="93" stroke="#0F766E" strokeWidth="2.5" />
        <line x1="85" y1="84" x2="85" y2="93" stroke="#0F766E" strokeWidth="2.5" />
        <rect x="100" y="68" width="22" height="34" rx="11" fill="#1E293B" stroke="#0D9488" strokeWidth="1.5" />
        <path d="M94 94 A17 17 0 0 0 128 94" fill="none" stroke="#334155" strokeWidth="2" />
        <line x1="111" y1="111" x2="111" y2="124" stroke="#334155" strokeWidth="2.5" />
        <line x1="100" y1="124" x2="122" y2="124" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
        <text x="83" y="148" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
          GALA DE VOCES · 4.º
        </text>
        {/* Tarjeta de guion */}
        <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
        <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0F766E">
          ENTREVISTA 4.º · EL CONSERJE DEL COLE
        </text>
        <text x="176" y="72" fontSize="7.2" fontWeight="700" fill="#0F172A">
          Trato de «usted» + pregunta abierta:
        </text>
        <text x="176" y="86" fontSize="7" fontStyle="italic" fill="#334155">
          «¿Qué anécdota recuerda con más cariño
        </text>
        <text x="176" y="98" fontSize="7" fontStyle="italic" fill="#334155">
          desde que abrió las puertas del colegio?»
        </text>
        <rect x="176" y="108" width="5" height="12" rx="2" fill="#14B8A6" />
        <rect x="185" y="102" width="5" height="24" rx="2" fill="#0D9488" />
        <rect x="194" y="107" width="5" height="14" rx="2" fill="#2DD4BF" />
        <rect x="203" y="101" width="5" height="26" rx="2" fill="#0D9488" />
        <rect x="212" y="106" width="5" height="16" rx="2" fill="#14B8A6" />
        <text x="228" y="118" fontSize="7" fontWeight="700" fill="#0F766E">
          Fragmento clave · 01:10
        </text>
        <rect x="176" y="132" width="196" height="18" rx="5" fill="#CCFBF1" />
        <text x="274" y="144" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#115E59">
          GUION 6W + ESCUCHA ACTIVA + REPREGUNTA
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#115E59">
          4.º SA7 · El arte de preguntar: Entrevista al conserje del cole
        </text>
      </svg>
    );
  }

  const isMazeTopic =
    topicId === 'llave-bosque' ||
    topicId === 'reloj-plaza' ||
    topicId === 'faro-tormenta' ||
    imageId === 'maze-forest' ||
    imageId === 'maze-clock' ||
    imageId === 'maze-lighthouse';

  if (isMazeTopic) {
    const mazeTheme =
      topicId === 'reloj-plaza'
        ? 'clock'
        : topicId === 'faro-tormenta'
        ? 'lighthouse'
        : topicId === 'llave-bosque'
        ? 'forest'
        : imageId === 'maze-clock'
        ? 'clock'
        : imageId === 'maze-lighthouse'
        ? 'lighthouse'
        : 'forest';

    if (mazeTheme === 'clock') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-indigo-50"
          role="img"
          aria-label="Relato ético ramificado El reloj detenido de la plaza con diagrama de decisiones y QR para la Biblioteca de Decisiones"
        >
          {/* Reloj de torre y bifurcación */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <circle cx="83" cy="86" r="28" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.2" />
          <line x1="83" y1="86" x2="83" y2="66" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="83" y1="86" x2="99" y2="92" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="83" cy="86" r="3" fill="#B45309" />
          <text x="83" y="132" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
            DILEMA · HONESTIDAD
          </text>
          <text x="83" y="146" fontSize="6.8" textAnchor="middle" fill="#B45309">
            Torreón · campana · adoquín
          </text>
          {/* Diagrama de flujo ramificado + QR */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#4338CA">
            BIBLIOTECA DE DECISIONES · SA9
          </text>
          <rect x="176" y="64" width="142" height="18" rx="5" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1" />
          <text x="247" y="76" fontSize="7" fontWeight="700" textAnchor="middle" fill="#312E81">
            NUDO 1: ¿Confiesas el error en la plaza?
          </text>
          <line x1="215" y1="82" x2="205" y2="96" stroke="#6366F1" strokeWidth="1.5" />
          <line x1="278" y1="82" x2="288" y2="96" stroke="#6366F1" strokeWidth="1.5" />
          <rect x="176" y="96" width="68" height="22" rx="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1" />
          <text x="210" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#166534">
            Camino A → Final 1
          </text>
          <rect x="252" y="96" width="68" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          <text x="286" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#92400E">
            Camino B → Final 2
          </text>
          {/* Mini QR */}
          <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#E0E7FF" />
          <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#3730A3">
            ENLACES VERIFICADOS · CC BY + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
            SA9 · Laberinto ético: El reloj detenido de la plaza
          </text>
        </svg>
      );
    }

    if (mazeTheme === 'lighthouse') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-sky-300 bg-gradient-to-b from-slate-900 via-indigo-950 to-sky-900"
          role="img"
          aria-label="Relato ético ramificado El faro de la marea alta con diagrama de decisiones y QR para la Biblioteca de Decisiones"
        >
          {/* Faro y olas */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <polygon points="88,68 144,54 144,86" fill="#FDE047" opacity="0.28" />
          <rect x="68" y="72" width="20" height="54" rx="3" fill="#F8FAFC" />
          <rect x="68" y="86" width="20" height="9" fill="#EF4444" />
          <rect x="68" y="106" width="20" height="9" fill="#EF4444" />
          <circle cx="78" cy="66" r="7" fill="#FDE047" />
          <path d="M22 132 Q48 122 74 132 T144 132" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="83" y="149" fontSize="7" fontWeight="700" textAnchor="middle" fill="#BAE6FD">
            SOLIDARIDAD · MAREA ALTA
          </text>
          {/* Diagrama de flujo ramificado + QR */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0369A1">
            BIBLIOTECA DE DECISIONES · SA9
          </text>
          <rect x="176" y="64" width="142" height="18" rx="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1" />
          <text x="247" y="76" fontSize="7" fontWeight="700" textAnchor="middle" fill="#0C4A6E">
            NUDO 1: ¿Bajas al espigón o das la señal?
          </text>
          <line x1="215" y1="82" x2="205" y2="96" stroke="#0284C7" strokeWidth="1.5" />
          <line x1="278" y1="82" x2="288" y2="96" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="176" y="96" width="68" height="22" rx="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1" />
          <text x="210" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#166534">
            Camino A → Final 1
          </text>
          <rect x="252" y="96" width="68" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          <text x="286" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#92400E">
            Camino B → Final 2
          </text>
          {/* Mini QR */}
          <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#E0F2FE" />
          <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#0369A1">
            ENLACES VERIFICADOS · CC BY + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#E0F2FE">
            SA9 · Laberinto ético: El faro de la marea alta
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-emerald-300 bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50"
        role="img"
        aria-label="Relato ético ramificado La llave del robledal prohibido con diagrama de decisiones y QR para la Biblioteca de Decisiones"
      >
        {/* Robledal, sendero bifurcado y llave */}
        <rect x="16" y="38" width="134" height="122" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
        <circle cx="52" cy="76" r="20" fill="#10B981" opacity="0.8" />
        <circle cx="114" cy="76" r="20" fill="#059669" opacity="0.8" />
        <rect x="48" y="92" width="8" height="24" rx="2" fill="#92400E" />
        <rect x="110" y="92" width="8" height="24" rx="2" fill="#92400E" />
        <path d="M83 134 V104 M83 104 L58 88 M83 104 L108 88" fill="none" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
        <text x="83" y="149" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">
          ROBLE · SAUCE · SENDERO
        </text>
        {/* Diagrama de flujo ramificado + QR */}
        <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
        <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0F766E">
          BIBLIOTECA DE DECISIONES · SA9
        </text>
        <rect x="176" y="64" width="142" height="18" rx="5" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1" />
        <text x="247" y="76" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
          NUDO 1: ¿Entregas la llave o guardas el secreto?
        </text>
        <line x1="215" y1="82" x2="205" y2="96" stroke="#0D9488" strokeWidth="1.5" />
        <line x1="278" y1="82" x2="288" y2="96" stroke="#0D9488" strokeWidth="1.5" />
        <rect x="176" y="96" width="68" height="22" rx="5" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1" />
        <text x="210" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#166534">
          Camino A → Final 1
        </text>
        <rect x="252" y="96" width="68" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
        <text x="286" y="110" fontSize="6.8" fontWeight="700" textAnchor="middle" fill="#92400E">
          Camino B → Final 2
        </text>
        {/* Mini QR */}
        <rect x="334" y="110" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
        <rect x="339" y="115" width="8" height="8" fill="#0F172A" />
        <rect x="359" y="115" width="8" height="8" fill="#0F172A" />
        <rect x="339" y="135" width="8" height="8" fill="#0F172A" />
        <rect x="352" y="127" width="5" height="5" fill="#0F172A" />
        <rect x="176" y="128" width="146" height="18" rx="5" fill="#D1FAE5" />
        <text x="249" y="140" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">
          ENLACES VERIFICADOS · CC BY + QR
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#065F46">
          SA9 · Laberinto ético: La llave del robledal prohibido
        </text>
      </svg>
    );
  }

  const isReportTopic =
    topicId === 'comedor-escolar' ||
    topicId === 'ecologia-patio' ||
    topicId === 'pantallas-convivencia' ||
    imageId === 'report-canteen' ||
    imageId === 'report-patio' ||
    imageId === 'report-screens';

  if (isReportTopic) {
    const reportTheme =
      topicId === 'ecologia-patio'
        ? 'patio'
        : topicId === 'pantallas-convivencia'
        ? 'screens'
        : topicId === 'comedor-escolar'
        ? 'canteen'
        : imageId === 'report-patio'
        ? 'patio'
        : imageId === 'report-screens'
        ? 'screens'
        : 'canteen';

    if (reportTheme === 'patio') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-300 bg-gradient-to-b from-emerald-50 via-teal-50 to-sky-50"
          role="img"
          aria-label="Maquetación ética del reportaje de investigación sobre la ecología del patio con tres fuentes contrastadas y QR"
        >
          {/* Ilustración del patio verde */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <circle cx="58" cy="84" r="24" fill="#34D399" opacity="0.75" />
          <circle cx="84" cy="76" r="20" fill="#10B981" opacity="0.8" />
          <rect x="66" y="96" width="10" height="34" rx="3" fill="#92400E" />
          <rect x="96" y="106" width="20" height="24" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.2" />
          <rect x="120" y="106" width="20" height="24" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
          <text x="83" y="148" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#065F46">
            PATIO SOSTENIBLE · CC BY
          </text>
          {/* Tarjeta de reportaje multimodal */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#0F766E">
            REPORTAJE SA8 · 3 FUENTES CONTRASTADAS
          </text>
          <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
            Ecología del patio: hechos frente a opiniones
          </text>
          <text x="176" y="88" fontSize="7" fill="#334155">
            • Fuente 1: Recuento semanal de residuos (dato)
          </text>
          <text x="176" y="101" fontSize="7" fill="#334155">
            • Fuente 2: Entrevista a conserjería y alumnado
          </text>
          <text x="176" y="114" fontSize="7" fill="#334155">
            • Fuente 3: Guía municipal de patios verdes
          </text>
          {/* Mini QR */}
          <rect x="334" y="112" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="117" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="117" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="137" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="129" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#D1FAE5" />
          <text x="249" y="140" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#065F46">
            BANCO LIBRE + CITA DE FUENTES + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#065F46">
            SA8 · Reportaje: La ecología del patio escolar
          </text>
        </svg>
      );
    }

    if (reportTheme === 'screens') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-indigo-50 via-sky-50 to-slate-50"
          role="img"
          aria-label="Maquetación ética del reportaje de investigación sobre pantallas y convivencia con tres fuentes contrastadas y QR"
        >
          {/* Ilustración equilibrio pantallas/lectura */}
          <rect x="16" y="38" width="134" height="122" rx="12" fill="#EEF2FF" stroke="#6366F1" strokeWidth="1.8" />
          <rect x="34" y="64" width="42" height="58" rx="6" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.6" />
          <circle cx="55" cy="115" r="2.5" fill="#4F46E5" />
          <rect x="40" y="72" width="30" height="32" rx="3" fill="#C7D2FE" />
          <rect x="90" y="72" width="44" height="50" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <line x1="97" y1="84" x2="127" y2="84" stroke="#B45309" strokeWidth="2" />
          <line x1="97" y1="94" x2="124" y2="94" stroke="#B45309" strokeWidth="2" />
          <line x1="97" y1="104" x2="120" y2="104" stroke="#B45309" strokeWidth="2" />
          <text x="83" y="148" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
            EQUILIBRIO DIGITAL · CC BY
          </text>
          {/* Tarjeta de reportaje multimodal */}
          <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="176" y="55" fontSize="8" fontWeight="700" fill="#4338CA">
            REPORTAJE SA8 · 3 FUENTES CONTRASTADAS
          </text>
          <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
            Pantallas y descanso: datos y voces del aula
          </text>
          <text x="176" y="88" fontSize="7" fill="#334155">
            • Fuente 1: Encuesta anónima de hábitos en 5.º
          </text>
          <text x="176" y="101" fontSize="7" fill="#334155">
            • Fuente 2: Guía pediátrica de salud y sueño
          </text>
          <text x="176" y="114" fontSize="7" fill="#334155">
            • Fuente 3: Testimonios de familias y alumnado
          </text>
          {/* Mini QR */}
          <rect x="334" y="112" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
          <rect x="339" y="117" width="8" height="8" fill="#0F172A" />
          <rect x="359" y="117" width="8" height="8" fill="#0F172A" />
          <rect x="339" y="137" width="8" height="8" fill="#0F172A" />
          <rect x="352" y="129" width="5" height="5" fill="#0F172A" />
          <rect x="176" y="128" width="146" height="18" rx="5" fill="#E0E7FF" />
          <text x="249" y="140" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
            BANCO LIBRE + CITA DE FUENTES + QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#3730A3">
            SA8 · Reportaje: Pantallas y convivencia en 5.º
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-teal-50"
        role="img"
        aria-label="Maquetación ética del reportaje de investigación sobre el comedor escolar con tres fuentes contrastadas y QR"
      >
        {/* Ilustración del comedor y medición de datos */}
        <rect x="16" y="38" width="134" height="122" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.8" />
        <circle cx="62" cy="92" r="24" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <circle cx="62" cy="92" r="15" fill="#FEF3C7" />
        <rect x="98" y="100" width="10" height="26" rx="2" fill="#0D9488" />
        <rect x="112" y="84" width="10" height="42" rx="2" fill="#F59E0B" />
        <rect x="126" y="68" width="10" height="58" rx="2" fill="#10B981" />
        <text x="83" y="148" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
          DATOS DEL COMEDOR · CC BY
        </text>
        {/* Tarjeta de reportaje multimodal */}
        <rect x="164" y="38" width="220" height="122" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.8" />
        <text x="176" y="55" fontSize="8" fontWeight="700" fill="#B45309">
          REPORTAJE SA8 · 3 FUENTES CONTRASTADAS
        </text>
        <text x="176" y="72" fontSize="7.5" fontWeight="700" fill="#0F172A">
          El comedor bajo la lupa: ruido y desperdicio
        </text>
        <text x="176" y="88" fontSize="7" fill="#334155">
          • Fuente 1: Registro diario de peso de sobras
        </text>
        <text x="176" y="101" fontSize="7" fill="#334155">
          • Fuente 2: Entrevista a cocina y monitoras
        </text>
        <text x="176" y="114" fontSize="7" fill="#334155">
          • Fuente 3: Encuesta de valoración del alumnado
        </text>
        {/* Mini QR */}
        <rect x="334" y="112" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.3" />
        <rect x="339" y="117" width="8" height="8" fill="#0F172A" />
        <rect x="359" y="117" width="8" height="8" fill="#0F172A" />
        <rect x="339" y="137" width="8" height="8" fill="#0F172A" />
        <rect x="352" y="129" width="5" height="5" fill="#0F172A" />
        <rect x="176" y="128" width="146" height="18" rx="5" fill="#FEF3C7" />
        <text x="249" y="140" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#92400E">
          BANCO LIBRE + CITA DE FUENTES + QR
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
          SA8 · Reportaje: El comedor escolar bajo la lupa
        </text>
      </svg>
    );
  }

  const isAidTopic =
    topicId === 'alivio-tristeza' ||
    topicId === 'alivio-soledad' ||
    topicId === 'alivio-enfado' ||
    imageId === 'aid-card-rain' ||
    imageId === 'aid-card-lantern' ||
    imageId === 'aid-card-leaf';

  if (isAidTopic) {
    const aidTheme =
      topicId === 'alivio-soledad'
        ? 'lantern'
        : topicId === 'alivio-enfado'
        ? 'leaf'
        : topicId === 'alivio-tristeza'
        ? 'rain'
        : imageId === 'aid-card-lantern'
        ? 'lantern'
        : imageId === 'aid-card-leaf'
        ? 'leaf'
        : 'rain';

    if (aidTheme === 'lantern') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 via-rose-50 to-orange-50"
          role="img"
          aria-label="Tarjeta poética serena con audio-QR para aliviar la soledad en la Caja de Primeros Auxilios Poéticos"
        >
          {/* Luz cálida de vela/farol */}
          <circle cx="96" cy="96" r="46" fill="#FEF3C7" opacity="0.7" />
          <circle cx="96" cy="96" r="28" fill="#FDE68A" opacity="0.75" />
          <rect x="86" y="96" width="20" height="38" rx="4" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
          <path d="M96 74 Q103 86 96 94 Q89 86 96 74 Z" fill="#F59E0B" />
          <text x="96" y="152" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            POEMA-TIRITA · COMPAÑÍA
          </text>
          {/* Tarjeta lírica + QR */}
          <rect x="168" y="40" width="214" height="118" rx="14" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="1.8" />
          <text x="182" y="59" fontSize="8" fontWeight="700" fill="#9F1239">
            BOTIQUÍN POÉTICO · 5.º PRIMARIA
          </text>
          <text x="182" y="78" fontSize="8" fontStyle="italic" fill="#334155">
            «Si una soledad silenciosa pesa,
          </text>
          <text x="182" y="92" fontSize="8" fontStyle="italic" fill="#334155">
            aquí tienes una voz serena,
          </text>
          <text x="182" y="106" fontSize="8" fontStyle="italic" fill="#334155">
            porque nadie camina sin abrazo.»
          </text>
          {/* Mini QR */}
          <rect x="330" y="108" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.4" />
          <rect x="335" y="113" width="8" height="8" fill="#0F172A" />
          <rect x="355" y="113" width="8" height="8" fill="#0F172A" />
          <rect x="335" y="133" width="8" height="8" fill="#0F172A" />
          <rect x="348" y="126" width="5" height="5" fill="#0F172A" />
          <rect x="357" y="135" width="5" height="5" fill="#0F172A" />
          <rect x="182" y="124" width="136" height="18" rx="5" fill="#FFE4E6" />
          <text x="250" y="136" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#9F1239">
            LENGUAJE INCLUSIVO · AUDIO-QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#9F1239">
            SA6 · Versos con alma: Luz cálida frente a la soledad
          </text>
        </svg>
      );
    }

    if (aidTheme === 'leaf') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-teal-50 to-sky-50"
          role="img"
          aria-label="Tarjeta poética serena con audio-QR para calmar el enfado y los nervios"
        >
          {/* Rama serena con hojas */}
          <path d="M44 134 Q90 92 142 66" fill="none" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="82" cy="96" rx="18" ry="8" fill="#6EE7B7" stroke="#059669" strokeWidth="1.2" transform="rotate(-38 82 96)" />
          <ellipse cx="114" cy="84" rx="18" ry="8" fill="#34D399" stroke="#047857" strokeWidth="1.2" transform="rotate(14 114 84)" />
          <ellipse cx="96" cy="120" rx="16" ry="7" fill="#A7F3D0" stroke="#059669" strokeWidth="1.2" transform="rotate(20 96 120)" />
          <text x="94" y="152" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
            POEMA-TIRITA · CALMA
          </text>
          {/* Tarjeta lírica + QR */}
          <rect x="168" y="40" width="214" height="118" rx="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
          <text x="182" y="59" fontSize="8" fontWeight="700" fill="#115E59">
            BOTIQUÍN POÉTICO · 5.º PRIMARIA
          </text>
          <text x="182" y="78" fontSize="8" fontStyle="italic" fill="#334155">
            «Respira muy despacio la tormenta,
          </text>
          <text x="182" y="92" fontSize="8" fontStyle="italic" fill="#334155">
            ese enfado fugaz pronto descansa,
          </text>
          <text x="182" y="106" fontSize="8" fontStyle="italic" fill="#334155">
            así que vuelve el aire a tu pecho.»
          </text>
          {/* Mini QR */}
          <rect x="330" y="108" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.4" />
          <rect x="335" y="113" width="8" height="8" fill="#0F172A" />
          <rect x="355" y="113" width="8" height="8" fill="#0F172A" />
          <rect x="335" y="133" width="8" height="8" fill="#0F172A" />
          <rect x="348" y="126" width="5" height="5" fill="#0F172A" />
          <rect x="357" y="135" width="5" height="5" fill="#0F172A" />
          <rect x="182" y="124" width="136" height="18" rx="5" fill="#CCFBF1" />
          <text x="250" y="136" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#0F766E">
            ESTÉTICA SERENA · AUDIO-QR
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#065F46">
            SA6 · Versos con alma: Respiro de calma ante el enfado
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 via-indigo-50 to-rose-50"
        role="img"
        aria-label="Tarjeta poética serena con audio-QR para aliviar la tristeza silenciosa"
      >
        {/* Nube suave y arco de calma */}
        <path d="M52 102 A20 20 0 0 1 84 82 A24 24 0 0 1 128 92 A16 16 0 0 1 132 118 H56 A16 16 0 0 1 52 102 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
        <circle cx="76" cy="130" r="3" fill="#38BDF8" />
        <circle cx="96" cy="136" r="3" fill="#60A5FA" />
        <circle cx="116" cy="130" r="3" fill="#38BDF8" />
        <path d="M62 76 Q96 46 130 76" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
        <text x="94" y="154" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#075985">
          POEMA-TIRITA · CONSUELO
        </text>
        {/* Tarjeta lírica + QR */}
        <rect x="168" y="40" width="214" height="118" rx="14" fill="#FFFFFF" stroke="#6366F1" strokeWidth="1.8" />
        <text x="182" y="59" fontSize="8" fontWeight="700" fill="#312E81">
          BOTIQUÍN POÉTICO · 5.º PRIMARIA
        </text>
        <text x="182" y="78" fontSize="8" fontStyle="italic" fill="#334155">
          «Una tristeza honda hoy te abraza,
        </text>
        <text x="182" y="92" fontSize="8" fontStyle="italic" fill="#334155">
          porque la lluvia riega la semilla;
        </text>
        <text x="182" y="106" fontSize="8" fontStyle="italic" fill="#334155">
          por eso brotará mañana el alba.»
        </text>
        {/* Mini QR */}
        <rect x="330" y="108" width="38" height="38" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.4" />
        <rect x="335" y="113" width="8" height="8" fill="#0F172A" />
        <rect x="355" y="113" width="8" height="8" fill="#0F172A" />
        <rect x="335" y="133" width="8" height="8" fill="#0F172A" />
        <rect x="348" y="126" width="5" height="5" fill="#0F172A" />
        <rect x="357" y="135" width="5" height="5" fill="#0F172A" />
        <rect x="182" y="124" width="136" height="18" rx="5" fill="#E0E7FF" />
        <text x="250" y="136" fontSize="7.2" fontWeight="700" textAnchor="middle" fill="#3730A3">
          CAJA POÉTICA · AUDIO-QR
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#312E81">
          SA6 · Versos con alma: Consuelo tras la tristeza silenciosa
        </text>
      </svg>
    );
  }

  if (imageId === 'club-literal-only') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SOLO RESUMEN · SIN INFERENCIA
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Iceberg · Lectura superficial
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: quedarse en el resumen literal no es una reseña crítica. Baja bajo el agua buscando pistas, valores implícitos y conectores.
        </p>
      </div>
    );
  }

  const isClubTopic =
    topicId === 'dilema-lealtad' ||
    topicId === 'dilema-justicia' ||
    topicId === 'dilema-libertad' ||
    imageId === 'club-iceberg-loyalty' ||
    imageId === 'club-iceberg-justice' ||
    imageId === 'club-iceberg-freedom';

  if (isClubTopic) {
    const clubTheme =
      topicId === 'dilema-justicia'
        ? 'justice'
        : topicId === 'dilema-libertad'
        ? 'freedom'
        : topicId === 'dilema-lealtad'
        ? 'loyalty'
        : imageId === 'club-iceberg-justice'
        ? 'justice'
        : imageId === 'club-iceberg-freedom'
        ? 'freedom'
        : 'loyalty';

    if (clubTheme === 'justice') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-sky-50 via-indigo-50 to-slate-200"
          role="img"
          aria-label="Iceberg literario y portfolio digital del Club de Lectura sobre justicia y valentía"
        >
          {/* Línea del agua */}
          <rect x="16" y="42" width="166" height="44" rx="8" fill="#E0F2FE" />
          <rect x="16" y="86" width="166" height="78" rx="8" fill="#1E3A8A" opacity="0.88" />
          {/* Iceberg */}
          <polygon points="99,48 124,86 74,86" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <polygon points="74,86 124,86 144,148 54,148" fill="#93C5FD" opacity="0.85" stroke="#BFDBFE" strokeWidth="1.5" />
          <text x="99" y="78" fontSize="7" fontWeight="700" textAnchor="middle" fill="#0369A1">
            LITERAL
          </text>
          <text x="99" y="109" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F172A">
            INFERENCIAS
          </text>
          <text x="99" y="124" fontSize="7" fontWeight="700" textAnchor="middle" fill="#1E3A8A">
            JUSTICIA · VALENTÍA
          </text>
          <text x="99" y="139" fontSize="6.5" textAnchor="middle" fill="#1E3A8A">
            Pistas textuales
          </text>
          {/* Portfolio y Podcast */}
          <rect x="196" y="42" width="188" height="122" rx="12" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2" />
          <text x="290" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#312E81">
            PORTFOLIO · RINCÓN LECTOR 5.º
          </text>
          <text x="208" y="80" fontSize="7.5" fill="#334155">
            • Pista: «Bajó la mirada ante el muro»
          </text>
          <text x="208" y="95" fontSize="7.5" fill="#334155">
            • Valor: Justicia frente a comodidad
          </text>
          <text x="208" y="110" fontSize="7.5" fill="#334155">
            • Cohesión: «porque» + «sin embargo»
          </text>
          <rect x="208" y="124" width="164" height="24" rx="6" fill="#E0E7FF" />
          <text x="290" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            🎙️ PODCAST · TERTULIA DIALÓGICA
          </text>
          <text x="16" y="25" fontSize="10.5" fontWeight="700" fill="#1E3A8A">
            SA7 · Club de Lectura: La plaza de los muros altos
          </text>
        </svg>
      );
    }

    if (clubTheme === 'freedom') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-300 bg-gradient-to-b from-cyan-50 via-teal-50 to-slate-200"
          role="img"
          aria-label="Iceberg literario y podcast del Club de Lectura sobre libertad y empatía"
        >
          {/* Línea del agua */}
          <rect x="16" y="42" width="166" height="44" rx="8" fill="#CCFBF1" />
          <rect x="16" y="86" width="166" height="78" rx="8" fill="#115E59" opacity="0.9" />
          {/* Iceberg */}
          <polygon points="99,48 124,86 74,86" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.5" />
          <polygon points="74,86 124,86 144,148 54,148" fill="#5EEAD4" opacity="0.85" stroke="#99F6E4" strokeWidth="1.5" />
          <text x="99" y="78" fontSize="7" fontWeight="700" textAnchor="middle" fill="#0F766E">
            LITERAL
          </text>
          <text x="99" y="109" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F172A">
            LO IMPLÍCITO
          </text>
          <text x="99" y="124" fontSize="7" fontWeight="700" textAnchor="middle" fill="#134E4A">
            LIBERTAD · EMPATÍA
          </text>
          <text x="99" y="139" fontSize="6.5" textAnchor="middle" fill="#134E4A">
            Dilema ético profundo
          </text>
          {/* Tarjeta Portfolio + Ondas Podcast */}
          <rect x="196" y="42" width="188" height="122" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="290" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            PORTFOLIO · RINCÓN LECTOR 5.º
          </text>
          <text x="208" y="80" fontSize="7.5" fill="#334155">
            • Pista: «Dejó la ventana entornada»
          </text>
          <text x="208" y="95" fontSize="7.5" fill="#334155">
            • Valor: Libertad frente a sobreprotección
          </text>
          <text x="208" y="110" fontSize="7.5" fill="#334155">
            • Reseña crítica con conectores
          </text>
          <rect x="208" y="124" width="164" height="24" rx="6" fill="#CCFBF1" />
          <text x="290" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            🎙️ CONCLUSIONES EN PODCAST · 5.º
          </text>
          <text x="16" y="25" fontSize="10.5" fontWeight="700" fill="#115E59">
            SA7 · Club de Lectura: La jaula de cristal en el desván
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-sky-50 to-indigo-100"
        role="img"
        aria-label="Iceberg literario y portfolio digital del Club de Lectura sobre lealtad y honestidad"
      >
        {/* Línea del agua */}
        <rect x="16" y="42" width="166" height="44" rx="8" fill="#FEF3C7" />
        <rect x="16" y="86" width="166" height="78" rx="8" fill="#1E293B" opacity="0.9" />
        {/* Iceberg */}
        <polygon points="99,48 124,86 74,86" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
        <polygon points="74,86 124,86 144,148 54,148" fill="#BAE6FD" opacity="0.9" stroke="#E0F2FE" strokeWidth="1.5" />
        <text x="99" y="78" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          HECHO
        </text>
        <text x="99" y="109" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F172A">
          ENTRE LÍNEAS
        </text>
        <text x="99" y="124" fontSize="7" fontWeight="700" textAnchor="middle" fill="#1E3A8A">
          LEALTAD · HONESTIDAD
        </text>
        <text x="99" y="139" fontSize="6.5" textAnchor="middle" fill="#1E3A8A">
          Pista → Valor implícito
        </text>
        {/* Portfolio Digital */}
        <rect x="196" y="42" width="188" height="122" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <text x="290" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          PORTFOLIO · RINCÓN LECTOR 5.º
        </text>
        <text x="208" y="80" fontSize="7.5" fill="#334155">
          • Pista: «Guardó silencio por su amigo»
        </text>
        <text x="208" y="95" fontSize="7.5" fill="#334155">
          • Dilema: Lealtad vs. Honestidad
        </text>
        <text x="208" y="110" fontSize="7.5" fill="#334155">
          • Opinión cohesionada («pero / porque»)
        </text>
        <rect x="208" y="124" width="164" height="24" rx="6" fill="#FEF3C7" />
        <text x="290" y="139" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          🎙️ TERTULIA DIALÓGICA + PODCAST
        </text>
        <text x="16" y="25" fontSize="10.5" fontWeight="700" fill="#92400E">
          SA7 · Club de Lectura: El secreto del cuaderno perdido
        </text>
      </svg>
    );
  }

  if (imageId === 'press-fake-alert') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          BULO · SIN FUENTES · SIN RIGOR
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Prensa Libre · Imagen o titular sin rigor
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: una noticia veraz necesita titular claro, datos contrastados en dos fuentes e imagen que sintetice el sentido.
        </p>
      </div>
    );
  }

  const isPressTopic =
    topicId === 'patio-envases' ||
    topicId === 'papel-aulas' ||
    topicId === 'comedor-compost' ||
    imageId === 'press-recycling' ||
    imageId === 'press-paper' ||
    imageId === 'press-compost';

  if (isPressTopic) {
    const pressTheme =
      topicId === 'papel-aulas'
        ? 'paper'
        : topicId === 'comedor-compost'
        ? 'compost'
        : topicId === 'patio-envases'
        ? 'recycling'
        : imageId === 'press-paper'
        ? 'paper'
        : imageId === 'press-compost'
        ? 'compost'
        : 'recycling';

    if (pressTheme === 'paper') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-sky-300 bg-gradient-to-b from-sky-50 via-white to-slate-100"
          role="img"
          aria-label="Portada de Prensa Libre de 3.º de Primaria sobre reutilización de papel en las aulas (ODS 12)"
        >
          {/* Cabecera del periódico */}
          <rect x="16" y="12" width="368" height="26" rx="6" fill="#0369A1" />
          <text x="28" y="29" fontSize="10" fontWeight="700" fill="#FFFFFF">
            PRENSA LIBRE · 3.º PRIMARIA
          </text>
          <text x="372" y="29" fontSize="8" fontWeight="700" textAnchor="end" fill="#BAE6FD">
            ODS 12 · VERIFICADO (2 FUENTES)
          </text>
          {/* Contenedor azul y hojas reutilizadas */}
          <rect x="24" y="50" width="154" height="114" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="52" y="72" width="44" height="58" rx="5" fill="#0284C7" stroke="#075985" strokeWidth="1.5" />
          <rect x="48" y="66" width="52" height="8" rx="3" fill="#075985" />
          <text x="74" y="105" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
            PAPEL
          </text>
          {/* Gráfico de barras de ahorro */}
          <rect x="112" y="104" width="14" height="26" rx="2" fill="#38BDF8" />
          <rect x="132" y="84" width="14" height="46" rx="2" fill="#0284C7" />
          <rect x="152" y="68" width="14" height="62" rx="2" fill="#10B981" />
          <text x="101" y="152" fontSize="7" fontWeight="700" textAnchor="middle" fill="#075985">
            FOTO + DATO CONTRASTADO
          </text>
          {/* Columna de noticia */}
          <rect x="192" y="50" width="192" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="204" y="68" fontSize="8.5" fontWeight="700" fill="#0F172A">
            3.º reduce a la mitad el papel
          </text>
          <text x="204" y="80" fontSize="8.5" fontWeight="700" fill="#0F172A">
            desperdiciado en las aulas
          </text>
          <text x="204" y="98" fontSize="7" fill="#475569">
            5W · Qué, quién, cuándo, dónde, por qué
          </text>
          <text x="204" y="112" fontSize="7" fill="#334155">
            Fuentes: conteo de aulas + conserjería.
          </text>
          <text x="204" y="125" fontSize="7" fill="#334155">
            Mejora: bandeja de hojas reutilizables.
          </text>
          <rect x="204" y="137" width="166" height="17" rx="5" fill="#E0F2FE" />
          <text x="287" y="148" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
            GALA DE LA PRENSA LIBRE · SA6
          </text>
        </svg>
      );
    }

    if (pressTheme === 'compost') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-300 bg-gradient-to-b from-emerald-50 via-white to-amber-50"
          role="img"
          aria-label="Portada de Prensa Libre de 3.º de Primaria sobre compostaje escolar de restos de fruta (ODS 12)"
        >
          {/* Cabecera del periódico */}
          <rect x="16" y="12" width="368" height="26" rx="6" fill="#047857" />
          <text x="28" y="29" fontSize="10" fontWeight="700" fill="#FFFFFF">
            PRENSA LIBRE · 3.º PRIMARIA
          </text>
          <text x="372" y="29" fontSize="8" fontWeight="700" textAnchor="end" fill="#A7F3D0">
            ODS 12 · VERIFICADO (2 FUENTES)
          </text>
          {/* Ilustración compostera + brote */}
          <rect x="24" y="50" width="154" height="114" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <rect x="46" y="88" width="54" height="44" rx="6" fill="#92400E" stroke="#78350F" strokeWidth="1.5" />
          <text x="73" y="114" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#FEF3C7">
            COMPOST
          </text>
          {/* Brote verde saliendo */}
          <line x1="134" y1="132" x2="134" y2="86" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="122" cy="94" rx="12" ry="6" fill="#22C55E" transform="rotate(-24 122 94)" />
          <ellipse cx="146" cy="94" rx="12" ry="6" fill="#16A34A" transform="rotate(24 146 94)" />
          <text x="101" y="152" fontSize="7" fontWeight="700" textAnchor="middle" fill="#065F46">
            DE RESTO ORGÁNICO A HUERTO
          </text>
          {/* Columna de noticia */}
          <rect x="192" y="50" width="192" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="204" y="68" fontSize="8.5" fontWeight="700" fill="#0F172A">
            Los restos de fruta del patio
          </text>
          <text x="204" y="80" fontSize="8.5" fontWeight="700" fill="#0F172A">
            darán abono al huerto escolar
          </text>
          <text x="204" y="98" fontSize="7" fill="#475569">
            5W · Qué, quién, cuándo, dónde, por qué
          </text>
          <text x="204" y="112" fontSize="7" fill="#334155">
            Fuentes: comedor + guía municipal ODS 12.
          </text>
          <text x="204" y="125" fontSize="7" fill="#334155">
            Mejora: cubo marrón junto al porche.
          </text>
          <rect x="204" y="137" width="166" height="17" rx="5" fill="#D1FAE5" />
          <text x="287" y="148" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
            GALA DE LA PRENSA LIBRE · SA6
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-white to-emerald-50"
        role="img"
        aria-label="Portada de Prensa Libre de 3.º de Primaria sobre envases y reciclaje en el recreo (ODS 12)"
      >
        {/* Cabecera del periódico */}
        <rect x="16" y="12" width="368" height="26" rx="6" fill="#B45309" />
        <text x="28" y="29" fontSize="10" fontWeight="700" fill="#FFFFFF">
          PRENSA LIBRE · 3.º PRIMARIA
        </text>
        <text x="372" y="29" fontSize="8" fontWeight="700" textAnchor="end" fill="#FDE68A">
          ODS 12 · VERIFICADO (2 FUENTES)
        </text>
        {/* Tres contenedores ODS 12 */}
        <rect x="24" y="50" width="154" height="114" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
        <rect x="38" y="78" width="34" height="52" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="1.5" />
        <rect x="84" y="78" width="34" height="52" rx="4" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
        <rect x="130" y="78" width="34" height="52" rx="4" fill="#34D399" stroke="#047857" strokeWidth="1.5" />
        <text x="55" y="108" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#713F12">
          ENVASES
        </text>
        <text x="101" y="108" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#0C4A6E">
          PAPEL
        </text>
        <text x="147" y="108" fontSize="6.5" fontWeight="700" textAnchor="middle" fill="#064E3B">
          ORGÁN.
        </text>
        <text x="101" y="152" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          PATIO LIMPIO · SEPARACIÓN REAL
        </text>
        {/* Columna de noticia */}
        <rect x="192" y="50" width="192" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="204" y="68" fontSize="8.5" fontWeight="700" fill="#0F172A">
          El alumnado de 3.º impulsa
        </text>
        <text x="204" y="80" fontSize="8.5" fontWeight="700" fill="#0F172A">
          recreos con menos envases
        </text>
        <text x="204" y="98" fontSize="7" fill="#475569">
          5W · Qué, quién, cuándo, dónde, por qué
        </text>
        <text x="204" y="112" fontSize="7" fill="#334155">
          Fuentes: conteo de patio + equipo eco.
        </text>
        <text x="204" y="125" fontSize="7" fill="#334155">
          Mejora: bocadillo en fiambrera reutilizable.
        </text>
        <rect x="204" y="137" width="166" height="17" rx="5" fill="#FEF3C7" />
        <text x="287" y="148" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          GALA DE LA PRENSA LIBRE · SA6
        </text>
      </svg>
    );
  }

  if (imageId === 'conclave-no-consensus') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN ESCUCHA · IMPUESTO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de El Gran Cónclave · Sin consenso
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: un decálogo impuesto por unos pocos no funciona. Escucha activamente, parafrasea y construye acuerdos de todos.
        </p>
      </div>
    );
  }

  const isConclaveTopic =
    topicId === 'balon-pista' ||
    topicId === 'turnos-juegos' ||
    topicId === 'patio-tranquilo' ||
    imageId === 'conclave-ball' ||
    imageId === 'conclave-turns' ||
    imageId === 'conclave-quiet';

  if (isConclaveTopic) {
    const conclaveTheme =
      topicId === 'turnos-juegos'
        ? 'turns'
        : topicId === 'patio-tranquilo'
        ? 'quiet'
        : topicId === 'balon-pista'
        ? 'ball'
        : imageId === 'conclave-turns'
        ? 'turns'
        : imageId === 'conclave-quiet'
        ? 'quiet'
        : 'ball';

    if (conclaveTheme === 'turns') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-emerald-50"
          role="img"
          aria-label="Mesa de Acuerdos de 3.º de Primaria: Decálogo de turnos rotativos de juegos y sombra"
        >
          {/* Círculo de diálogo */}
          <circle cx="118" cy="104" r="48" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="118" cy="54" r="11" fill="#0D9488" />
          <circle cx="70" cy="104" r="11" fill="#F59E0B" />
          <circle cx="166" cy="104" r="11" fill="#6366F1" />
          <circle cx="118" cy="152" r="11" fill="#10B981" />
          {/* Reloj de turnos en el centro */}
          <circle cx="118" cy="104" r="20" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <line x1="118" y1="104" x2="118" y2="91" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="118" y1="104" x2="129" y2="108" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cartulina del Decálogo */}
          <rect x="218" y="42" width="160" height="114" rx="12" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="298" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            DECÁLOGO 3.º · CONSENSO
          </text>
          <text x="230" y="80" fontSize="7.5" fill="#334155">
            1. Turnos rotativos de 10 min
          </text>
          <text x="230" y="95" fontSize="7.5" fill="#334155">
            2. Juegos y sombra compartidos
          </text>
          <text x="230" y="110" fontSize="7.5" fill="#334155">
            3. Escuchamos y parafraseamos
          </text>
          <rect x="232" y="124" width="132" height="18" rx="6" fill="#CCFBF1" />
          <text x="298" y="136" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            AUDIO 2 · CÁPSULA DE ACUERDOS
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#92400E">
            SA5 · El Gran Cónclave: Turnos justos de juegos y sombra
          </text>
        </svg>
      );
    }

    if (conclaveTheme === 'quiet') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-sky-50 via-indigo-50 to-emerald-50"
          role="img"
          aria-label="Mesa de Acuerdos de 3.º de Primaria: Zona tranquila de lectura y charla en el patio"
        >
          {/* Zona tranquila del patio con árbol y banco */}
          <rect x="22" y="48" width="182" height="110" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          <circle cx="64" cy="84" r="22" fill="#86EFAC" stroke="#15803D" strokeWidth="1.5" />
          <rect x="59" y="104" width="10" height="32" rx="2" fill="#92400E" />
          {/* Banco de lectura */}
          <rect x="94" y="112" width="90" height="10" rx="3" fill="#B45309" />
          <rect x="102" y="122" width="8" height="16" fill="#78350F" />
          <rect x="168" y="122" width="8" height="16" fill="#78350F" />
          {/* Libro abierto */}
          <path d="M122 98 Q138 90 154 98 V108 Q138 102 122 108 Z" fill="#FFFFFF" stroke="#4338CA" strokeWidth="1.5" />
          <text x="113" y="66" fontSize="8" fontWeight="700" textAnchor="middle" fill="#065F46">
            ZONA TRANQUILA · SIN PELOTAZOS
          </text>
          {/* Cartulina del Decálogo */}
          <rect x="220" y="42" width="160" height="114" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="300" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#312E81">
            MESA DE ACUERDOS · 3.º
          </text>
          <text x="232" y="80" fontSize="7.5" fill="#334155">
            1. Rincón seguro para leer/hablar
          </text>
          <text x="232" y="95" fontSize="7.5" fill="#334155">
            2. Discrepancia con cortesía
          </text>
          <text x="232" y="110" fontSize="7.5" fill="#334155">
            3. Acuerdo votado por todos
          </text>
          <rect x="234" y="124" width="132" height="18" rx="6" fill="#E0E7FF" />
          <text x="300" y="136" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#3730A3">
            BOTIQUÍN DE PALABRAS ACTIVO
          </text>
          <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#312E81">
            SA5 · El Gran Cónclave: Zona tranquila y convivencia en el patio
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-300 bg-gradient-to-b from-teal-50 via-emerald-50 to-amber-50"
        role="img"
        aria-label="Mesa de Acuerdos de 3.º de Primaria: Reparto justo del balón y la pista en el recreo"
      >
        {/* Pista dividida equitativamente */}
        <rect x="22" y="46" width="180" height="110" rx="12" fill="#D1FAE5" stroke="#0D9488" strokeWidth="2" />
        <line x1="112" y1="46" x2="112" y2="156" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="112" cy="101" r="18" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        {/* Balón y etiqueta de turno */}
        <circle cx="68" cy="96" r="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
        <polygon points="68,88 74,93 72,101 64,101 62,93" fill="#0F172A" />
        <text x="68" y="128" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#065F46">
          PISTA POR TURNOS
        </text>
        <text x="156" y="96" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
          OTROS JUEGOS
        </text>
        <text x="156" y="112" fontSize="7" textAnchor="middle" fill="#115E59">
          COMPARTIDOS
        </text>
        {/* Cartulina del Decálogo */}
        <rect x="218" y="42" width="162" height="114" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
        <text x="299" y="61" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#115E59">
          DECÁLOGO DEL RECREO · 3.º
        </text>
        <text x="230" y="80" fontSize="7.5" fill="#334155">
          1. Dos días balón, dos multijuego
        </text>
        <text x="230" y="95" fontSize="7.5" fill="#334155">
          2. Todos tienen turno de palabra
        </text>
        <text x="230" y="110" fontSize="7.5" fill="#334155">
          3. Se rebate la idea, no la persona
        </text>
        <rect x="232" y="124" width="134" height="18" rx="6" fill="#FEF3C7" />
        <text x="299" y="136" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
          CONSENSO DE EL GRAN CÓNCLAVE
        </text>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#115E59">
          SA5 · El Gran Cónclave: Reparto justo del balón y la pista
        </text>
      </svg>
    );
  }

  if (imageId === 'theater-no-stage-dir') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          GUION SIN ACOTACIONES · PLANO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Script Lab · Falta acción escénica
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: sin acotaciones entre paréntesis ni diálogos vivos, la compañía no sabe qué gestos ni movimientos dar a la leyenda.
        </p>
      </div>
    );
  }

  const isTheaterTopic =
    topicId === 'faro-niebla' ||
    topicId === 'puente-bosque' ||
    topicId === 'molino-viento' ||
    imageId === 'theater-lantern' ||
    imageId === 'theater-bridge' ||
    imageId === 'theater-mill';

  if (isTheaterTopic) {
    const theaterTheme =
      topicId === 'puente-bosque'
        ? 'bridge'
        : topicId === 'molino-viento'
        ? 'mill'
        : topicId === 'faro-niebla'
        ? 'lantern'
        : imageId === 'theater-bridge'
        ? 'bridge'
        : imageId === 'theater-mill'
        ? 'mill'
        : 'lantern';

    if (theaterTheme === 'bridge') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-300 bg-gradient-to-b from-emerald-50 via-teal-50 to-sky-100"
          role="img"
          aria-label="Escenario teatral de la leyenda del Puente de las Tres Campanas con guion y acotaciones"
        >
          {/* Telón lateral */}
          <path d="M0 0 H40 Q28 85 18 180 H0 Z" fill="#9F1239" opacity="0.88" />
          <path d="M400 0 H364 Q374 85 384 180 H400 Z" fill="#9F1239" opacity="0.88" />
          <path d="M0 0 Q200 28 400 0 V14 Q200 38 0 14 Z" fill="#BE123C" />
          {/* Río y puente de piedra */}
          <rect x="26" y="138" width="210" height="32" rx="6" fill="#38BDF8" opacity="0.45" />
          <path d="M36 138 Q130 78 224 138" fill="none" stroke="#64748B" strokeWidth="14" strokeLinecap="round" />
          <path d="M46 138 Q130 88 214 138" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeDasharray="6 4" />
          {/* Tres campanas doradas */}
          <circle cx="96" cy="96" r="8" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="130" cy="84" r="9.5" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="164" cy="96" r="8" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="96" cy="105" r="2" fill="#78350F" />
          <circle cx="130" cy="94" r="2.2" fill="#78350F" />
          <circle cx="164" cy="105" r="2" fill="#78350F" />
          {/* Tarjeta de guion teatral */}
          <rect x="242" y="46" width="118" height="106" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
          <text x="301" y="64" fontSize="8" fontWeight="700" textAnchor="middle" fill="#115E59">
            GALA 3.º · GUION
          </text>
          <text x="252" y="81" fontSize="7.5" fontWeight="700" fill="#0F172A">
            GUARDIANA:
          </text>
          <text x="252" y="94" fontSize="7" fontStyle="italic" fill="#0F766E">
            (Alza la llave despacio)
          </text>
          <text x="252" y="108" fontSize="7" fill="#334155">
            «Aquel puente sonó
          </text>
          <text x="252" y="120" fontSize="7" fill="#334155">
            mientras caía la niebla»
          </text>
          <rect x="254" y="131" width="94" height="14" rx="4" fill="#CCFBF1" />
          <text x="301" y="141" fontSize="7" fontWeight="700" textAnchor="middle" fill="#115E59">
            DIÁLOGO + ACOTACIÓN
          </text>
          <text x="48" y="34" fontSize="10.5" fontWeight="700" fill="#065F46">
            SA4 · Escenario: El Puente de las Tres Campanas
          </text>
        </svg>
      );
    }

    if (theaterTheme === 'mill') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-300 bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-100"
          role="img"
          aria-label="Escenario teatral de la leyenda del Molino que Giraba al Revés con guion y acotaciones"
        >
          {/* Telón lateral */}
          <path d="M0 0 H40 Q28 85 18 180 H0 Z" fill="#9F1239" opacity="0.88" />
          <path d="M400 0 H364 Q374 85 384 180 H400 Z" fill="#9F1239" opacity="0.88" />
          <path d="M0 0 Q200 28 400 0 V14 Q200 38 0 14 Z" fill="#BE123C" />
          {/* Colina y molino */}
          <ellipse cx="130" cy="166" rx="108" ry="28" fill="#86EFAC" />
          <rect x="108" y="88" width="44" height="68" rx="6" fill="#FFFBEB" stroke="#B45309" strokeWidth="2" />
          <polygon points="104,90 130,66 156,90" fill="#D97706" />
          <rect x="123" y="132" width="14" height="24" rx="4" fill="#92400E" />
          {/* Aspas del molino */}
          <line x1="88" y1="64" x2="172" y2="112" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <line x1="172" y1="64" x2="88" y2="112" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="130" cy="88" r="7" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          {/* Flecha mágica de giro inverso */}
          <path d="M72 78 A44 44 0 0 1 116 44" fill="none" stroke="#EA580C" strokeWidth="2" strokeDasharray="4 3" />
          {/* Tarjeta de guion teatral */}
          <rect x="242" y="46" width="118" height="106" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="301" y="64" fontSize="8" fontWeight="700" textAnchor="middle" fill="#92400E">
            GALA 3.º · GUION
          </text>
          <text x="252" y="81" fontSize="7.5" fontWeight="700" fill="#0F172A">
            MOLINERO:
          </text>
          <text x="252" y="94" fontSize="7" fontStyle="italic" fill="#B45309">
            (Señala la brújula)
          </text>
          <text x="252" y="108" fontSize="7" fill="#334155">
            «El viento soplaba fuerte
          </text>
          <text x="252" y="120" fontSize="7" fill="#334155">
            cuando giró al revés»
          </text>
          <rect x="254" y="131" width="94" height="14" rx="4" fill="#FEF3C7" />
          <text x="301" y="141" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
            DIÁLOGO + ACOTACIÓN
          </text>
          <text x="48" y="34" fontSize="10.5" fontWeight="700" fill="#92400E">
            SA4 · Escenario: El Molino que Giraba al Revés
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-800"
        role="img"
        aria-label="Escenario teatral de la leyenda del Faro que Guardaba las Voces con farol, guion y acotaciones"
      >
        {/* Telón lateral */}
        <path d="M0 0 H38 Q26 85 16 180 H0 Z" fill="#9F1239" opacity="0.92" />
        <path d="M400 0 H362 Q374 85 384 180 H400 Z" fill="#9F1239" opacity="0.92" />
        <path d="M0 0 Q200 28 400 0 V14 Q200 38 0 14 Z" fill="#BE123C" />
        {/* Haz de luz del faro */}
        <polygon points="122,74 238,52 238,108" fill="#FDE047" opacity="0.22" />
        {/* Torre del faro y farol antiguo */}
        <rect x="98" y="84" width="32" height="72" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
        <rect x="98" y="102" width="32" height="12" fill="#EF4444" />
        <rect x="98" y="128" width="32" height="12" fill="#EF4444" />
        <rect x="103" y="64" width="22" height="20" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2" />
        <polygon points="99,64 114,50 129,64" fill="#DC2626" />
        {/* Mar nocturno */}
        <path d="M26 154 Q76 142 126 154 T226 154 V172 H26 Z" fill="#0284C7" opacity="0.65" />
        {/* Tarjeta de guion teatral */}
        <rect x="240" y="46" width="118" height="106" rx="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
        <text x="299" y="64" fontSize="8" fontWeight="700" textAnchor="middle" fill="#92400E">
          GALA 3.º · GUION
        </text>
        <text x="250" y="81" fontSize="7.5" fontWeight="700" fill="#0F172A">
          FARERA:
        </text>
        <text x="250" y="94" fontSize="7" fontStyle="italic" fill="#4338CA">
          (Sostiene aquel farol)
        </text>
        <text x="250" y="108" fontSize="7" fill="#334155">
          «La mar rugía en calma
        </text>
        <text x="250" y="120" fontSize="7" fill="#334155">
          cuando oyó una voz»
        </text>
        <rect x="252" y="131" width="94" height="14" rx="4" fill="#FEF3C7" />
        <text x="299" y="141" fontSize="7" fontWeight="700" textAnchor="middle" fill="#92400E">
          DIÁLOGO + ACOTACIÓN
        </text>
        <text x="48" y="34" fontSize="10.5" fontWeight="700" fill="#FEF08A">
          SA4 · Escenario: El Faro que Guardaba las Voces
        </text>
      </svg>
    );
  }

  if (imageId === 'poem-mismatch') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          FORMA SIN SENTIDO · RUIDO
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Taller Poético
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: la silueta del caligrama debe representar el tema del poema y el texto siempre es el centro.
        </p>
      </div>
    );
  }

  const isPoemTopic =
    topicId === 'ola-mar' ||
    topicId === 'arbol-otono' ||
    topicId === 'estrella-noche' ||
    imageId === 'poem-wave' ||
    imageId === 'poem-tree' ||
    imageId === 'poem-comet';

  if (isPoemTopic) {
    const poemTheme =
      topicId === 'arbol-otono'
        ? 'tree'
        : topicId === 'estrella-noche'
        ? 'comet'
        : topicId === 'ola-mar'
        ? 'wave'
        : imageId === 'poem-tree'
        ? 'tree'
        : imageId === 'poem-comet'
        ? 'comet'
        : 'wave';

    if (poemTheme === 'tree') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-amber-50 via-emerald-50 to-teal-100"
          role="img"
          aria-label="Caligrama poético en forma de árbol con versos sensoriales y QR"
        >
          {/* Copa formada por líneas de verso */}
          <ellipse cx="145" cy="76" rx="78" ry="40" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="145" y="56" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#166534">
            hojas doradas y susurrantes
          </text>
          <text x="145" y="71" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#15803D">
            abrazan la brisa tibia de la tarde
          </text>
          <text x="145" y="86" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#166534">
            como manos verdes hacia el sol
          </text>
          <text x="145" y="100" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F766E">
            latido vivo del patio
          </text>
          {/* Tronco poético */}
          <rect x="132" y="114" width="26" height="44" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          <text x="145" y="131" fontSize="7" fontWeight="700" textAnchor="middle" fill="#78350F">
            raíz
          </text>
          <text x="145" y="143" fontSize="7" fontWeight="700" textAnchor="middle" fill="#78350F">
            firme
          </text>
          <text x="145" y="154" fontSize="7" fontWeight="700" textAnchor="middle" fill="#78350F">
            savia
          </text>
          {/* Tarjeta Antología QR */}
          <rect x="252" y="54" width="124" height="96" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="314" y="73" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#115E59">
            ANTOLOGÍA QR · 4.º
          </text>
          <rect x="292" y="82" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <rect x="298" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="320" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="298" y="110" width="10" height="10" fill="#0F172A" />
          <rect x="314" y="104" width="6" height="6" fill="#0F172A" />
          <rect x="324" y="114" width="6" height="6" fill="#0F172A" />
          <text x="314" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            VOZ · SONIDO · COLOR
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
            SA6 · Caligrama y Videopoema: Latido de las hojas
          </text>
        </svg>
      );
    }

    if (poemTheme === 'comet') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-300 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900"
          role="img"
          aria-label="Caligrama poético en forma de cometa nocturno con versos luminosos y QR"
        >
          {/* Estrellitas */}
          <circle cx="48" cy="48" r="2" fill="#FEF08A" />
          <circle cx="115" cy="42" r="1.5" fill="#E0E7FF" />
          <circle cx="230" cy="46" r="2" fill="#FEF08A" />
          <circle cx="72" cy="146" r="1.8" fill="#BAE6FD" />
          {/* Estela del cometa */}
          <path d="M36 132 Q118 118 196 76" fill="none" stroke="#818CF8" strokeWidth="14" strokeLinecap="round" opacity="0.28" />
          <path d="M46 140 Q124 126 198 82" fill="none" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
          {/* Estrella cabeza del cometa */}
          <polygon points="204,58 210,72 225,74 213,84 216,99 204,91 191,99 195,84 183,74 198,72" fill="#FDE047" />
          {/* Versos siguiendo la estela */}
          <text x="50" y="122" fontSize="8.5" fontWeight="700" fill="#E0E7FF" transform="rotate(-17 50 122)">
            chispa silenciosa que cruza el terciopelo azul
          </text>
          <text x="64" y="142" fontSize="8" fontWeight="700" fill="#BAE6FD" transform="rotate(-17 64 142)">
            faro viajero de la noche serena
          </text>
          {/* Tarjeta QR */}
          <rect x="260" y="54" width="118" height="96" rx="10" fill="#FFFFFF" stroke="#818CF8" strokeWidth="2" />
          <text x="319" y="73" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#312E81">
            VIDEOPOEMA QR
          </text>
          <rect x="297" y="82" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <rect x="303" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="325" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="303" y="110" width="10" height="10" fill="#0F172A" />
          <rect x="319" y="104" width="6" height="6" fill="#0F172A" />
          <rect x="329" y="114" width="6" height="6" fill="#0F172A" />
          <text x="319" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#4338CA">
            GALA DE VERSOS
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#E0E7FF">
            SA6 · Caligrama y Videopoema: Viaje por el cielo nocturno
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-sky-200 bg-gradient-to-b from-sky-100 via-cyan-50 to-blue-100"
        role="img"
        aria-label="Caligrama poético en forma de ola marina con versos sensoriales y QR"
      >
        {/* Silueta de ola */}
        <path d="M18 136 Q66 64 134 86 Q188 104 236 136 L236 156 L18 156 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
        <path d="M18 118 Q74 52 142 74 Q190 90 232 118" fill="none" stroke="#0369A1" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="34" y="96" fontSize="8.5" fontWeight="700" fill="#075985">
          ola salada y espumosa
        </text>
        <text x="48" y="114" fontSize="8.5" fontWeight="700" fill="#0369A1">
          canta como caracola despierta
        </text>
        <text x="38" y="134" fontSize="8.5" fontWeight="700" fill="#0C4A6E">
          susurro fresco sobre la arena tibia
        </text>
        {/* Tarjeta Antología QR */}
        <rect x="256" y="54" width="122" height="96" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
        <text x="317" y="73" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#075985">
          ANTOLOGÍA QR · 4.º
        </text>
        <rect x="295" y="82" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
        <rect x="301" y="88" width="10" height="10" fill="#0F172A" />
        <rect x="323" y="88" width="10" height="10" fill="#0F172A" />
        <rect x="301" y="110" width="10" height="10" fill="#0F172A" />
        <rect x="317" y="104" width="6" height="6" fill="#0F172A" />
        <rect x="327" y="114" width="6" height="6" fill="#0F172A" />
        <text x="317" y="141" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0369A1">
          VOZ · SONIDO · COLOR
        </text>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#075985">
          SA6 · Caligrama y Videopoema: El secreto de la marea
        </text>
      </svg>
    );
  }

  if (imageId === 'review-cliche') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          «SÚPER CHULO» · SIN RAZONES
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta de Redacción · Palabra comodín
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: «chulo» o «guay» no convencen. Usa adjetivos precisos, conectores causales y estructura clara.
        </p>
      </div>
    );
  }

  const isReviewTopic =
    topicId === 'libro-aventuras' ||
    topicId === 'peli-animacion' ||
    topicId === 'partido-torneo' ||
    imageId === 'review-book' ||
    imageId === 'review-cinema' ||
    imageId === 'review-sports';

  if (isReviewTopic) {
    const reviewTheme =
      topicId === 'peli-animacion'
        ? 'cinema'
        : topicId === 'partido-torneo'
        ? 'sports'
        : topicId === 'libro-aventuras'
        ? 'book'
        : imageId === 'review-cinema'
        ? 'cinema'
        : imageId === 'review-sports'
        ? 'sports'
        : 'book';

    if (reviewTheme === 'cinema') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-800"
          role="img"
          aria-label="Ilustración del boletín escolar con reseña de cine y código QR"
        >
          {/* Claqueta */}
          <rect x="28" y="64" width="112" height="78" rx="8" fill="#1E293B" stroke="#818CF8" strokeWidth="2" />
          <polygon points="28,64 140,64 140,80 28,80" fill="#E0E7FF" />
          <polygon points="42,64 56,64 46,80 32,80" fill="#1E293B" />
          <polygon points="74,64 88,64 78,80 64,80" fill="#1E293B" />
          <polygon points="106,64 120,64 110,80 96,80" fill="#1E293B" />
          <text x="84" y="108" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#F8FAFC">
            CRÍTICA DE CINE
          </text>
          <text x="84" y="124" fontSize="9" textAnchor="middle" fill="#FDE047">
            ★★★★☆
          </text>
          {/* Tarjeta boletín + QR */}
          <rect x="166" y="48" width="206" height="100" rx="10" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
          <text x="180" y="70" fontSize="9.5" fontWeight="700" fill="#312E81">
            BOLETÍN 4.º · RESEÑA CULTURAL
          </text>
          <rect x="180" y="80" width="112" height="7" rx="3" fill="#C7D2FE" />
          <rect x="180" y="94" width="96" height="7" rx="3" fill="#E2E8F0" />
          <rect x="180" y="108" width="106" height="7" rx="3" fill="#E2E8F0" />
          <rect x="180" y="122" width="76" height="12" rx="6" fill="#DCFCE7" />
          <text x="218" y="131" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#166534">
            FICHA · RESUMEN · OPINIÓN
          </text>
          {/* Mini QR */}
          <rect x="312" y="82" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <rect x="318" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="340" y="88" width="10" height="10" fill="#0F172A" />
          <rect x="318" y="110" width="10" height="10" fill="#0F172A" />
          <rect x="334" y="104" width="6" height="6" fill="#0F172A" />
          <rect x="344" y="114" width="6" height="6" fill="#0F172A" />
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#E0E7FF">
            SA5 · Gala de Recomendaciones: Reseña de película con QR
          </text>
        </svg>
      );
    }

    if (reviewTheme === 'sports') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-amber-50 via-orange-50 to-emerald-100"
          role="img"
          aria-label="Ilustración del boletín escolar con crónica deportiva y marcador"
        >
          <rect x="0" y="132" width="400" height="48" fill="#BBF7D0" />
          {/* Marcador deportivo */}
          <rect x="26" y="54" width="128" height="86" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
          <text x="90" y="74" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#FDE047">
            TORNEO ESCOLAR 4.º
          </text>
          <text x="58" y="106" fontSize="20" fontWeight="800" textAnchor="middle" fill="#38BDF8">
            24
          </text>
          <text x="90" y="104" fontSize="14" fontWeight="700" textAnchor="middle" fill="#94A3B8">
            –
          </text>
          <text x="122" y="106" fontSize="20" fontWeight="800" textAnchor="middle" fill="#4ADE80">
            22
          </text>
          <text x="90" y="128" fontSize="8" fontWeight="700" textAnchor="middle" fill="#E2E8F0">
            PARTIDO TREPIDANTE
          </text>
          {/* Tarjeta crónica + QR */}
          <rect x="174" y="48" width="198" height="98" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="188" y="69" fontSize="9.5" fontWeight="700" fill="#0F766E">
            CRÓNICA DEPORTIVA · 6W
          </text>
          <rect x="188" y="78" width="108" height="7" rx="3" fill="#99F6E4" />
          <rect x="188" y="92" width="96" height="7" rx="3" fill="#E2E8F0" />
          <rect x="188" y="106" width="102" height="7" rx="3" fill="#E2E8F0" />
          <rect x="188" y="120" width="94" height="14" rx="6" fill="#FEF3C7" />
          <text x="235" y="130" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#92400E">
            HECHOS + VALORACIÓN
          </text>
          {/* Mini QR */}
          <rect x="314" y="80" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <rect x="320" y="86" width="10" height="10" fill="#0F172A" />
          <rect x="342" y="86" width="10" height="10" fill="#0F172A" />
          <rect x="320" y="108" width="10" height="10" fill="#0F172A" />
          <rect x="336" y="102" width="6" height="6" fill="#0F172A" />
          <rect x="346" y="112" width="6" height="6" fill="#0F172A" />
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
            SA5 · Boletín Escolar: Crónica deportiva con código QR
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-amber-50 via-parchment-100 to-teal-100"
        role="img"
        aria-label="Ilustración del boletín escolar con reseña de libro y código QR"
      >
        {/* Portada libro */}
        <rect x="28" y="48" width="108" height="102" rx="8" fill="#0F766E" stroke="#134E4A" strokeWidth="2" />
        <rect x="38" y="48" width="8" height="102" fill="#115E59" />
        <circle cx="86" cy="86" r="18" fill="#FEF3C7" />
        <polygon points="86,72 91,98 81,98" fill="#D97706" />
        <text x="86" y="122" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
          EL FARO DE LOS
        </text>
        <text x="86" y="134" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#FDE047">
          VIENTOS ★★★★★
        </text>
        {/* Boletín con QR */}
        <rect x="158" y="48" width="214" height="102" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
        <text x="172" y="69" fontSize="9.5" fontWeight="700" fill="#92400E">
          BOLETÍN DEL AULA · RESEÑA
        </text>
        <rect x="172" y="79" width="118" height="7" rx="3" fill="#FDE68A" />
        <rect x="172" y="93" width="106" height="7" rx="3" fill="#E2E8F0" />
        <rect x="172" y="107" width="112" height="7" rx="3" fill="#E2E8F0" />
        <rect x="172" y="122" width="108" height="14" rx="6" fill="#CCFBF1" />
        <text x="226" y="132" fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#115E59">
          ADJETIVOS PRECISOS + QR
        </text>
        {/* Mini QR */}
        <rect x="314" y="82" width="44" height="44" rx="4" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
        <rect x="320" y="88" width="10" height="10" fill="#0F172A" />
        <rect x="342" y="88" width="10" height="10" fill="#0F172A" />
        <rect x="320" y="110" width="10" height="10" fill="#0F172A" />
        <rect x="336" y="104" width="6" height="6" fill="#0F172A" />
        <rect x="346" y="114" width="6" height="6" fill="#0F172A" />
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
          SA5 · Boletín de Recomendaciones: Reseña literaria con QR
        </text>
      </svg>
    );
  }

  if (imageId === 'debate-shouting') {
    return (
      <div className="relative h-36 w-full rounded-xl bg-rose-50 border-2 border-dashed border-rose-400 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 flex items-center justify-center -rotate-12 text-2xl font-black text-rose-700 tracking-widest select-none">
          SIN ESCUCHA · INTERRUPCIONES
        </div>
        <span className="relative z-10 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
          Alerta del Ring de las Ideas
        </span>
        <p className="relative z-10 text-xs text-slate-700 mt-2">
          Recuerda: en un debate se rebate la idea, nunca a la persona. Escucha, respeta el turno y argumenta.
        </p>
      </div>
    );
  }

  const isDebateTopic =
    topicId === 'deberes-tarde' ||
    topicId === 'patio-juegos' ||
    topicId === 'huerto-recreo' ||
    imageId === 'debate-homework' ||
    imageId === 'debate-playground' ||
    imageId === 'debate-club';

  if (isDebateTopic) {
    const debateTheme =
      topicId === 'patio-juegos'
        ? 'playground'
        : topicId === 'huerto-recreo'
        ? 'club'
        : topicId === 'deberes-tarde'
        ? 'homework'
        : imageId === 'debate-playground'
        ? 'playground'
        : imageId === 'debate-club'
        ? 'club'
        : 'homework';

    if (debateTheme === 'playground') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100"
          role="img"
          aria-label="Ilustración del Torneo de Debate sobre zonas inclusivas de juego en el patio"
        >
          <rect x="0" y="122" width="400" height="58" fill="#E2E8F0" />
          {/* Zona deporte */}
          <rect x="26" y="68" width="150" height="84" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <circle cx="101" cy="110" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
          <circle cx="101" cy="110" r="6" fill="#1E293B" />
          <text x="101" y="84" fontSize="9" fontWeight="700" textAnchor="middle" fill="#92400E">
            ZONA BALÓN
          </text>
          {/* Zona juegos tranquilos */}
          <rect x="218" y="68" width="156" height="84" rx="10" fill="#DCFCE7" stroke="#0D9488" strokeWidth="2" />
          <rect x="248" y="98" width="40" height="30" rx="5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.5" />
          <circle cx="322" cy="112" r="14" fill="#A7F3D0" stroke="#0F766E" strokeWidth="1.5" />
          <text x="296" y="84" fontSize="9" fontWeight="700" textAnchor="middle" fill="#065F46">
            ZONA JUEGOS Y CHARLA
          </text>
          {/* Bocadillos de diálogo */}
          <rect x="164" y="34" width="72" height="24" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
          <text x="200" y="50" fontSize="9" fontWeight="700" textAnchor="middle" fill="#92400E">
            DEBATE 4.º
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#92400E">
            SA4 · Ring de las Ideas: Patio con zonas inclusivas
          </text>
        </svg>
      );
    }

    if (debateTheme === 'club') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50"
          role="img"
          aria-label="Ilustración del Torneo de Debate sobre club de huerto y biblioteca en el recreo"
        >
          <rect x="0" y="132" width="400" height="48" fill="#BBF7D0" />
          {/* Bancal del huerto */}
          <rect x="42" y="102" width="132" height="44" rx="6" fill="#92400E" />
          <rect x="50" y="108" width="116" height="20" rx="3" fill="#78350F" />
          <circle cx="76" cy="96" r="12" fill="#22C55E" />
          <circle cx="108" cy="92" r="14" fill="#16A34A" />
          <circle cx="140" cy="96" r="12" fill="#22C55E" />
          {/* Estantería biblioteca */}
          <rect x="228" y="68" width="126" height="78" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <rect x="242" y="84" width="16" height="42" rx="2" fill="#F59E0B" />
          <rect x="262" y="90" width="16" height="36" rx="2" fill="#0EA5E9" />
          <rect x="282" y="82" width="16" height="44" rx="2" fill="#10B981" />
          <rect x="302" y="88" width="16" height="38" rx="2" fill="#6366F1" />
          <rect x="322" y="85" width="16" height="41" rx="2" fill="#F43F5E" />
          <text x="291" y="140" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#0F766E">
            CLUB DE LECTURA Y HUERTO
          </text>
          <text x="16" y="24" fontSize="11" fontWeight="700" fill="#065F46">
            SA4 · Ring de las Ideas: Club voluntario en el recreo
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-indigo-50 via-amber-50 to-parchment-100"
        role="img"
        aria-label="Ilustración del Torneo de Debate sobre lectura libre y deberes por la tarde"
      >
        <rect x="0" y="136" width="400" height="44" fill="#E2E8F0" />
        {/* Mesa de debate con dos atriles */}
        <rect x="52" y="86" width="96" height="58" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
        <text x="100" y="108" fontSize="9" fontWeight="700" textAnchor="middle" fill="#3730A3">
          EQUIPO A
        </text>
        <text x="100" y="124" fontSize="8" textAnchor="middle" fill="#64748B">
          Razones + «porque»
        </text>
        <rect x="252" y="86" width="96" height="58" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
        <text x="300" y="108" fontSize="9" fontWeight="700" textAnchor="middle" fill="#115E59">
          EQUIPO B
        </text>
        <text x="300" y="124" fontSize="8" textAnchor="middle" fill="#64748B">
          «Sin embargo» + respeto
        </text>
        {/* Balanza / libro central */}
        <circle cx="200" cy="84" r="24" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <path d="M187 82 Q200 75 213 82 L213 92 Q200 86 187 92 Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
        <line x1="200" y1="78" x2="200" y2="90" stroke="#D97706" strokeWidth="1.5" />
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#312E81">
          SA4 · Torneo de Debate Cooperativo: Lectura libre y tardes
        </text>
      </svg>
    );
  }

  const isCivicTopic =
    topicId === 'sombra-patio' ||
    topicId === 'paso-seguro' ||
    topicId === 'rincon-lectura' ||
    imageId === 'civic-shade' ||
    imageId === 'civic-crosswalk' ||
    imageId === 'civic-reading';

  if (isCivicTopic) {
    const civicTheme =
      topicId === 'paso-seguro'
        ? 'crosswalk'
        : topicId === 'rincon-lectura'
        ? 'reading'
        : topicId === 'sombra-patio'
        ? 'shade'
        : imageId === 'civic-crosswalk'
        ? 'crosswalk'
        : imageId === 'civic-reading'
        ? 'reading'
        : 'shade';

    if (civicTheme === 'crosswalk') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-teal-200 bg-gradient-to-b from-sky-100 via-slate-100 to-slate-300"
          role="img"
          aria-label="Ilustración ciudadana de paso de peatones seguro frente al colegio"
        >
          <rect x="0" y="98" width="400" height="82" fill="#475569" />
          {/* Franjas paso de peatones */}
          <rect x="70" y="112" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="135" y="112" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="200" y="112" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="265" y="112" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="70" y="142" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="135" y="142" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="200" y="142" width="48" height="14" rx="2" fill="#F8FAFC" />
          <rect x="265" y="142" width="48" height="14" rx="2" fill="#F8FAFC" />
          {/* Señal zona escolar */}
          <line x1="345" y1="45" x2="345" y2="108" stroke="#334155" strokeWidth="4" />
          <polygon points="345,32 368,68 322,68" fill="#FACC15" stroke="#B91C1C" strokeWidth="3" />
          <circle cx="345" cy="56" r="4" fill="#1E293B" />
          <text x="16" y="26" fontSize="11" fontWeight="700" fill="#0F766E">
            SA5 · Propuesta ciudadana: Entorno escolar seguro
          </text>
        </svg>
      );
    }

    if (civicTheme === 'reading') {
      return (
        <svg
          viewBox="0 0 400 180"
          className="w-full h-36 rounded-xl border border-indigo-200 bg-gradient-to-b from-amber-50 via-emerald-50 to-teal-100"
          role="img"
          aria-label="Ilustración ciudadana de rincón de lectura tranquilo en el patio"
        >
          <rect x="0" y="136" width="400" height="44" fill="#86EFAC" />
          {/* Árbol */}
          <rect x="64" y="88" width="16" height="54" rx="3" fill="#92400E" />
          <circle cx="72" cy="70" r="32" fill="#22C55E" />
          <circle cx="94" cy="78" r="22" fill="#16A34A" />
          {/* Banco de madera */}
          <rect x="145" y="112" width="115" height="12" rx="4" fill="#B45309" />
          <rect x="145" y="96" width="115" height="10" rx="4" fill="#D97706" />
          <rect x="155" y="124" width="8" height="22" fill="#78350F" />
          <rect x="242" y="124" width="8" height="22" fill="#78350F" />
          {/* Libro abierto */}
          <path d="M188 106 Q202 100 216 106 L216 116 Q202 111 188 116 Z" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
          <line x1="202" y1="103" x2="202" y2="114" stroke="#4F46E5" strokeWidth="1.5" />
          {/* Cartel rincón tranquilo */}
          <rect x="292" y="80" width="76" height="32" rx="6" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <line x1="330" y1="112" x2="330" y2="144" stroke="#0F766E" strokeWidth="3" />
          <text x="330" y="100" fontSize="9" fontWeight="700" textAnchor="middle" fill="#0F766E">
            LECTURA
          </text>
          <text x="16" y="26" fontSize="11" fontWeight="700" fill="#1E3A8A">
            SA5 · Propuesta ciudadana: Rincón de lectura tranquilo
          </text>
        </svg>
      );
    }

    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100"
        role="img"
        aria-label="Ilustración ciudadana de patio escolar con sombra y arbolado"
      >
        <circle cx="345" cy="38" r="22" fill="#FDE047" />
        <rect x="0" y="136" width="400" height="44" fill="#CBD5E1" />
        {/* Toldo escolar */}
        <polygon points="120,66 290,66 270,90 140,90" fill="#0D9488" opacity="0.9" />
        <line x1="138" y1="88" x2="138" y2="144" stroke="#334155" strokeWidth="3.5" />
        <line x1="272" y1="88" x2="272" y2="144" stroke="#334155" strokeWidth="3.5" />
        {/* Sombra proyectada */}
        <ellipse cx="205" cy="150" rx="84" ry="12" fill="#64748B" opacity="0.35" />
        {/* Árboles */}
        <rect x="55" y="96" width="14" height="48" rx="3" fill="#92400E" />
        <circle cx="62" cy="82" r="26" fill="#16A34A" />
        <rect x="328" y="96" width="14" height="48" rx="3" fill="#92400E" />
        <circle cx="335" cy="82" r="24" fill="#22C55E" />
        <text x="16" y="26" fontSize="11" fontWeight="700" fill="#065F46">
          SA5 · Propuesta ciudadana: Patio con sombra y árboles
        </text>
      </svg>
    );
  }

  const resolvedTheme =
    topicId === 'polinizadores'
      ? 'bees'
      : topicId === 'residuos'
      ? 'waste'
      : topicId === 'agua'
      ? 'water'
      : imageId === 'urban-bees'
      ? 'bees'
      : imageId === 'coastal-care'
      ? 'waste'
      : 'water';

  if (resolvedTheme === 'bees') {
    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-amber-200 bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-100"
        role="img"
        aria-label="Ilustración libre de polinizadores en un jardín escolar"
      >
        <circle cx="340" cy="40" r="24" fill="#FDE047" opacity="0.9" />
        <path d="M0 140 Q100 110 200 135 T400 125 L400 180 L0 180 Z" fill="#86EFAC" />
        <path d="M0 155 Q130 135 260 152 T400 148 L400 180 L0 180 Z" fill="#4ADE80" />
        {/* Lavanda y flores */}
        <line x1="95" y1="150" x2="95" y2="95" stroke="#15803D" strokeWidth="3" />
        <circle cx="95" cy="92" r="10" fill="#A855F7" />
        <circle cx="88" cy="102" r="7" fill="#C084FC" />
        <circle cx="102" cy="102" r="7" fill="#C084FC" />
        <line x1="210" y1="155" x2="210" y2="90" stroke="#15803D" strokeWidth="3" />
        <circle cx="210" cy="86" r="14" fill="#FACC15" />
        <circle cx="210" cy="86" r="6" fill="#92400E" />
        <line x1="305" y1="152" x2="305" y2="104" stroke="#15803D" strokeWidth="3" />
        <circle cx="305" cy="100" r="11" fill="#FB7185" />
        <circle cx="305" cy="100" r="5" fill="#FEF08A" />
        {/* Trayectoria de abeja */}
        <path
          d="M110 85 Q155 45 198 76"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        {/* Abeja */}
        <ellipse cx="160" cy="64" rx="12" ry="8" fill="#FACC15" stroke="#1E293B" strokeWidth="1.5" />
        <line x1="156" y1="57" x2="156" y2="71" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="163" y1="57" x2="163" y2="71" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="158" cy="53" rx="6" ry="4" fill="#FFFFFF" opacity="0.85" />
        <ellipse cx="165" cy="54" rx="5" ry="3.5" fill="#FFFFFF" opacity="0.85" />
        <text x="16" y="26" fontSize="11" fontWeight="700" fill="#065F46">
          CC BY 4.0 · Boceto de campo: Refugio de polinizadores
        </text>
      </svg>
    );
  }

  if (resolvedTheme === 'waste') {
    return (
      <svg
        viewBox="0 0 400 180"
        className="w-full h-36 rounded-xl border border-emerald-200 bg-gradient-to-b from-teal-50 via-emerald-50 to-amber-50"
        role="img"
        aria-label="Ilustración libre de patio limpio y reciclaje"
      >
        <rect x="0" y="138" width="400" height="42" fill="#E2E8F0" />
        {/* Tres contenedores */}
        <rect x="75" y="74" width="56" height="72" rx="8" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
        <text x="103" y="116" fontSize="10" fontWeight="700" textAnchor="middle" fill="#713F12">
          ENVASES
        </text>
        <rect x="172" y="74" width="56" height="72" rx="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <text x="200" y="116" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0C4A6E">
          PAPEL
        </text>
        <rect x="269" y="74" width="56" height="72" rx="8" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
        <text x="297" y="116" fontSize="10" fontWeight="700" textAnchor="middle" fill="#14532D">
          ORGÁNICO
        </text>
        <circle cx="350" cy="36" r="18" fill="#FDE047" />
        <text x="16" y="26" fontSize="11" fontWeight="700" fill="#0F766E">
          CC BY 4.0 · Esquema de patio sin residuos
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 180"
      className="w-full h-36 rounded-xl border border-sky-200 bg-gradient-to-b from-sky-100 via-cyan-50 to-blue-200"
      role="img"
      aria-label="Ilustración libre del viaje del agua en el barrio"
    >
      <circle cx="345" cy="36" r="20" fill="#FDE047" />
      {/* Montañas */}
      <polygon points="0,125 85,55 170,125" fill="#94A3B8" />
      <polygon points="105,125 195,48 285,125" fill="#64748B" />
      <polygon points="175,65 195,48 215,65" fill="#F8FAFC" />
      {/* Río y fuente */}
      <path d="M180 125 Q210 142 160 158 T260 180 L340 180 Q280 150 250 125 Z" fill="#38BDF8" />
      <rect x="290" y="102" width="38" height="36" rx="6" fill="#0284C7" />
      <circle cx="309" cy="120" r="7" fill="#BAE6FD" />
      {/* Gotas */}
      <path d="M75 72 Q82 84 75 90 Q68 84 75 72 Z" fill="#0EA5E9" />
      <path d="M115 92 Q122 104 115 110 Q108 104 115 92 Z" fill="#0284C7" />
      <text x="16" y="26" fontSize="11" fontWeight="700" fill="#075985">
        CC BY 4.0 · Cuaderno de campo: El viaje del agua
      </text>
    </svg>
  );
}
