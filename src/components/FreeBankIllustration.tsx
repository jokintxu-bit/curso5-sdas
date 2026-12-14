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
