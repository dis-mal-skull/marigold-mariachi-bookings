export function CalaveraCharraMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Sombrero charro */}
      <ellipse cx="32" cy="21" rx="28" ry="6.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M17 20C19 10 25 7 32 7C39 7 45 10 47 20"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M10 21.5C21 24.5 43 24.5 54 21.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
      {/* Calavera estilizada */}
      <path
        d="M19 29C19 23.5 24.5 20.5 32 20.5C39.5 20.5 45 23.5 45 29C45 35.5 41.5 40 39 43V49C39 51.5 36.5 53 32 53C27.5 53 25 51.5 25 49V43C22.5 40 19 35.5 19 29Z"
        fill="var(--noche-deep)"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      {/* Flores de cempasuchil en ojos */}
      <circle cx="26.5" cy="33" r="3.6" stroke="var(--rosa-mexicano)" strokeWidth="1.6" />
      <circle cx="26.5" cy="33" r="1.4" fill="currentColor" />
      <circle cx="37.5" cy="33" r="3.6" stroke="var(--rosa-mexicano)" strokeWidth="1.6" />
      <circle cx="37.5" cy="33" r="1.4" fill="currentColor" />
      {/* Nariz corazon invertido */}
      <path d="M32 37.5L30.2 41H33.8L32 37.5Z" fill="var(--rosa-mexicano)" />
      {/* Bigote charro retro */}
      <path
        d="M21 44.5C24.5 42.5 28.5 42.5 32 45C35.5 42.5 39.5 42.5 43 44.5C40 47.2 35.5 47 32 45.5C28.5 47 24 47.2 21 44.5Z"
        fill="currentColor"
      />
      {/* Dientes */}
      <path d="M27.5 49.5H36.5M30 48V51.5M34 48V51.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function PapelPicadoDivider() {
  const flags = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  return (
    <div className="w-full overflow-hidden border-y border-border/60 bg-noche-deep/80" aria-hidden="true">
      <svg viewBox="0 0 1200 44" className="h-7 w-full sm:h-9" preserveAspectRatio="none">
        <path d="M0 3 Q300 11 600 3 T1200 3" stroke="var(--cempasuchil)" strokeOpacity="0.45" strokeWidth="1.5" fill="none" />
        {flags.map((idx) => {
          const x = idx * 100;
          const isRosa = idx % 2 === 1;
          const strokeColor = isRosa ? "var(--rosa-mexicano)" : "var(--cempasuchil)";
          return (
            <g key={idx} transform={`translate(${x}, 4)`}>
              <path
                d="M4 0 H96 V26 Q73 38 50 28 Q27 38 4 26 Z"
                fill={strokeColor}
                fillOpacity="0.11"
                stroke={strokeColor}
                strokeOpacity="0.5"
                strokeWidth="1.1"
              />
              <path
                d="M50 8 L56 16 L50 24 L44 16 Z"
                fill={strokeColor}
                fillOpacity="0.45"
              />
              <circle cx="28" cy="16" r="2.2" fill={strokeColor} fillOpacity="0.5" />
              <circle cx="72" cy="16" r="2.2" fill={strokeColor} fillOpacity="0.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function FiligranaDivider({ className = "mx-auto w-56 text-cempasuchil" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 36" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" className={className}>
      <path d="M0 18H102" strokeOpacity="0.45" />
      <path d="M218 18H320" strokeOpacity="0.45" />
      <path d="M160 5L171 18L160 31L149 18Z" fill="var(--rosa-mexicano)" fillOpacity="0.32" stroke="var(--cempasuchil)" />
      <circle cx="160" cy="18" r="2.6" fill="currentColor" stroke="none" />
      <path d="M146 18C138 18 134 10 126 10C118 10 114 15 114 19C114 23 118 26 122 26C126 26 128 23 128 20" strokeOpacity="0.85" />
      <path d="M174 18C182 18 186 10 194 10C202 10 206 15 206 19C206 23 202 26 198 26C194 26 192 23 192 20" strokeOpacity="0.85" />
      <circle cx="107" cy="18" r="2" fill="currentColor" stroke="none" />
      <circle cx="213" cy="18" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}