import React from 'react';
import './ArchitecturalPlate.css';

interface ArchitecturalPlateProps {
  variant:
    | 'about'
    | 'why'
    | 'residential'
    | 'commercial'
    | 'civil'
    | 'ceiling'
    | 'carpentry'
    | 'finishing'
    | 'portfolio';
  code?: string;
  label?: string;
  sublabel?: string;
  isPlaceholder?: boolean;
  className?: string;
}

export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({
  variant,
  code,
  label,
  sublabel,
  isPlaceholder = false,
  className = ''
}) => {
  return (
    <div className={`arch-plate arch-plate--${variant} ${className}`}>
      <div className="arch-plate__grid" aria-hidden="true" />

      {/* Bespoke Architectural Linework SVG per theme */}
      <svg
        className="arch-plate__drawing"
        viewBox="0 0 800 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {(variant === 'about' || variant === 'residential') && (
          <>
            <rect x="70" y="60" width="660" height="440" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
            <line x1="70" y1="150" x2="730" y2="150" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="290" y1="60" x2="290" y2="500" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
            <rect x="340" y="195" width="320" height="190" stroke="currentColor" strokeOpacity="0.48" strokeWidth="1.2" />
            <line x1="445" y1="195" x2="445" y2="385" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
            <line x1="555" y1="195" x2="555" y2="385" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" />
            <path d="M120 440 H250 V240 H120 Z" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.2" />
            <line x1="145" y1="240" x2="145" y2="440" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="170" y1="240" x2="170" y2="440" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="195" y1="240" x2="195" y2="440" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="220" y1="240" x2="220" y2="440" stroke="currentColor" strokeOpacity="0.2" />
          </>
        )}

        {(variant === 'commercial' || variant === 'why') && (
          <>
            <rect x="65" y="75" width="670" height="410" stroke="currentColor" strokeOpacity="0.26" />
            <line x1="230" y1="75" x2="230" y2="485" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="400" y1="75" x2="400" y2="485" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="570" y1="75" x2="570" y2="485" stroke="currentColor" strokeOpacity="0.24" />
            <rect x="115" y="135" width="570" height="290" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M115 360 H685" stroke="currentColor" strokeOpacity="0.35" />
            <circle cx="400" cy="245" r="54" stroke="currentColor" strokeOpacity="0.38" strokeDasharray="4 4" />
          </>
        )}

        {variant === 'civil' && (
          <>
            <path d="M80 430 L400 130 L720 430" stroke="currentColor" strokeOpacity="0.28" />
            <rect x="140" y="140" width="520" height="300" stroke="currentColor" strokeOpacity="0.42" />
            <line x1="140" y1="240" x2="660" y2="240" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="140" y1="340" x2="660" y2="340" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="313" y1="140" x2="313" y2="440" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="486" y1="140" x2="486" y2="440" stroke="currentColor" strokeOpacity="0.24" />
          </>
        )}

        {variant === 'ceiling' && (
          <>
            <rect x="90" y="90" width="620" height="380" rx="28" stroke="currentColor" strokeOpacity="0.48" strokeWidth="1.2" />
            <rect x="145" y="140" width="510" height="280" rx="22" stroke="currentColor" strokeOpacity="0.34" />
            <rect x="200" y="190" width="400" height="180" rx="16" stroke="currentColor" strokeOpacity="0.24" />
            <circle cx="400" cy="280" r="36" stroke="currentColor" strokeOpacity="0.45" />
            <circle cx="145" cy="140" r="4" fill="currentColor" fillOpacity="0.4" />
            <circle cx="655" cy="140" r="4" fill="currentColor" fillOpacity="0.4" />
            <circle cx="145" cy="420" r="4" fill="currentColor" fillOpacity="0.4" />
            <circle cx="655" cy="420" r="4" fill="currentColor" fillOpacity="0.4" />
          </>
        )}

        {variant === 'carpentry' && (
          <>
            <rect x="120" y="85" width="560" height="390" stroke="currentColor" strokeOpacity="0.4" />
            {Array.from({ length: 14 }).map((_, i) => (
              <line
                key={i}
                x1={155 + i * 18}
                y1="105"
                x2={155 + i * 18}
                y2="455"
                stroke="currentColor"
                strokeOpacity="0.26"
              />
            ))}
            <rect x="430" y="135" width="215" height="290" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
            <line x1="430" y1="280" x2="645" y2="280" stroke="currentColor" strokeOpacity="0.32" />
          </>
        )}

        {variant === 'finishing' && (
          <>
            <rect x="110" y="95" width="260" height="370" stroke="currentColor" strokeOpacity="0.42" />
            <rect x="140" y="125" width="200" height="310" stroke="currentColor" strokeOpacity="0.24" />
            <rect x="430" y="95" width="260" height="370" stroke="currentColor" strokeOpacity="0.42" />
            <rect x="460" y="125" width="200" height="310" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="400" y1="70" x2="400" y2="490" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="5 5" />
          </>
        )}

        {variant === 'portfolio' && (
          <>
            <rect x="60" y="55" width="680" height="450" stroke="currentColor" strokeOpacity="0.24" />
            <line x1="60" y1="120" x2="740" y2="120" stroke="currentColor" strokeOpacity="0.18" />
            <line x1="60" y1="440" x2="740" y2="440" stroke="currentColor" strokeOpacity="0.18" />
            <rect x="150" y="160" width="500" height="240" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1.2" />
            <line x1="150" y1="160" x2="650" y2="400" stroke="currentColor" strokeOpacity="0.12" />
            <line x1="650" y1="160" x2="150" y2="400" stroke="currentColor" strokeOpacity="0.12" />
          </>
        )}
      </svg>

      {/* Architectural Corner Marks */}
      <span className="arch-plate__corner arch-plate__corner--tl" aria-hidden="true" />
      <span className="arch-plate__corner arch-plate__corner--tr" aria-hidden="true" />
      <span className="arch-plate__corner arch-plate__corner--bl" aria-hidden="true" />
      <span className="arch-plate__corner arch-plate__corner--br" aria-hidden="true" />

      <div className="arch-plate__meta">
        {code && <span className="arch-plate__code">{code}</span>}
        {isPlaceholder && (
          <span className="arch-plate__placeholder-tag">
            TEMPORARY PLACEHOLDER — REPLACE WITH PROJECT PHOTO
          </span>
        )}
        {!isPlaceholder && label && (
          <span className="arch-plate__label">{label}</span>
        )}
        {sublabel && <span className="arch-plate__sublabel">{sublabel}</span>}
      </div>
    </div>
  );
};
