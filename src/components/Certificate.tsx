import React from 'react';

interface CertificateProps {
  name?: string;
  id?: string;
  date?: string;
  score?: string; // Kept for prop parity, though unused in the visual output
}

export default function Certificate({ name, id, date }: CertificateProps) {
  return (
    <div id="certificate-node" className="printable-certificate overflow-hidden bg-white w-full max-w-[1100px] mx-auto h-[816px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] relative box-border flex flex-col items-center justify-between px-[64px] pt-[64px] pb-[96px]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');
        
        .font-serif-custom {
          font-family: 'Playfair Display', ui-serif, Georgia, serif;
        }
        .font-sans-custom {
          font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
        }

        @media print {
          @page {
            size: landscape;
            margin: 0;
          }
          body {
            background: white;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .printable-certificate {
             box-shadow: none !important;
             border: none !important;
             height: 100vh !important;
             width: 100vw !important;
             max-width: 100% !important;
             margin: 0 !important;
          }
        }
      `}</style>

      {/* Decorative Soft Shadow Frame - 32px from edge */}
      <div className="absolute inset-[32px] shadow-[0_0_60px_rgba(0,0,0,0.03)] ring-1 ring-slate-50 pointer-events-none rounded-sm"></div>

      {/* Top Right Gold Seal */}
      <div className="absolute top-[40px] right-[40px] z-20 flex items-center justify-center">
        {(() => {
          const cx = 60, cy = 60;
          const numPoints = 16; 
          const outerR = 55;
          const innerR = 47;
          const points = [];
          for (let i = 0; i < numPoints * 2; i++) {
            const angle = (i * Math.PI) / numPoints;
            const radius = i % 2 === 0 ? outerR : innerR;
            points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
          }
          const polygonPoints = points.join(' ');
          
          return (
            <svg viewBox="0 0 120 120" className="w-[125px] h-[125px] text-[#C69227] drop-shadow-md">
              <defs>
                <path id="topTextCurve" d="M 23 60 a 37 37 0 0 1 74 0" fill="transparent" />
                <path id="bottomTextCurve" d="M 17 60 a 43 43 0 0 0 86 0" fill="transparent" />
              </defs>
              <polygon 
                points={polygonPoints} 
                fill="currentColor" 
                stroke="currentColor" 
                strokeWidth="5" 
                strokeLinejoin="round" 
              />
              
              {/* Decorative Rings */}
              <circle cx="60" cy="60" r="45.5" fill="none" stroke="white" strokeWidth="0.75" opacity="0.9" />
              <circle cx="60" cy="60" r="33.5" fill="none" stroke="white" strokeWidth="1.25" strokeDasharray="1.5 3"/>
              <circle cx="60" cy="60" r="29.5" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1 3" opacity="0.7" />
              
              {/* Curved Text */}
              <text fill="white" fontSize="8" fontWeight="700" letterSpacing="0.08em" className="font-sans-custom uppercase">
                <textPath href="#topTextCurve" startOffset="50%" textAnchor="middle">Synergy Scout</textPath>
              </text>
              <text fill="white" fontSize="7.5" fontWeight="600" letterSpacing="0.05em" className="font-sans-custom uppercase">
                <textPath href="#bottomTextCurve" startOffset="50%" textAnchor="middle">Recruiting Mastery</textPath>
              </text>

              {/* Center Text */}
              <text x="60" y="56.5" fill="white" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.02em" className="font-sans-custom">CERTIFIED</text>
              <text x="60" y="68.5" fill="white" fontSize="10.5" fontWeight="800" textAnchor="middle" letterSpacing="0.02em" className="font-sans-custom">PROFESSIONAL</text>
            </svg>
          );
        })()}
      </div>

      {/* Top Header / Logo */}
      <div className="w-full flex-shrink-0 flex flex-col items-center mt-6 z-10 w-fit relative bg-white px-8">
        <div className="text-[#002855] text-[32px] font-[800] tracking-[0.05em] uppercase leading-none font-sans-custom">
          SYNERGY SCOUT
        </div>
        <div className="text-[#002855] text-[15px] mt-1.5 font-medium font-sans-custom tracking-[0.02em]">
          Talent aligned
        </div>
      </div>
      
      {/* Content Anchor */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[850px] text-center z-10 pt-4 pb-2">
        
        <div className="font-sans-custom text-[14px] tracking-[0.12em] font-bold text-[#002855] uppercase mb-10 items-center flex gap-4">
          <span className="w-12 h-[2px] bg-[#D4AF37]"></span>
          Certificate of Completion
          <span className="w-12 h-[2px] bg-[#D4AF37]"></span>
        </div>

        <h1 className="font-serif-custom text-[34px] font-bold text-[#002855] leading-[1.1] mb-10 tracking-tight">
          Technical Recruiting Mastery
        </h1>

        <p className="font-sans-custom text-[16px] text-slate-500 font-medium tracking-wide">
          Congratulations,
        </p>

        <h2 className="font-serif-custom text-[42px] font-bold text-[#002855] leading-none tracking-tight mt-12 mb-8">
          {name || "Naveen Kumar Sharma"}
        </h2>

        <div className="w-24 h-[1px] bg-slate-300 mb-8"></div>

        <div className="font-sans-custom text-[15px] font-medium text-slate-500 tracking-wide mb-10">
          Course completed on {date}
        </div>

        <p className="font-sans-custom text-[16px] leading-[1.85] text-slate-700 max-w-[650px] mb-12">
          You're now better prepared to apply our best practices with confidence and consistency in your day-to-day work.
        </p>

        {/* Skills Section - Pill Style tags */}
        <div className="flex flex-col items-center w-full mt-2">
          <p className="font-sans-custom text-[12px] uppercase tracking-widest font-bold text-[#002855] mb-5">
            Top skills covered
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-[600px]">
             {[
               "Technical Recruiting", 
               "Talent Sourcing", 
               "Profile Analysis", 
               "Client Communication"
             ].map(skill => (
               <span key={skill} className="px-5 py-2 bg-[#f8fafc] border border-slate-200 text-slate-700 font-sans-custom text-[14px] font-medium rounded-full">
                 {skill}
               </span>
             ))}
          </div>
        </div>

      </div>

      {/* Seal & ID */}
      <div className="w-full relative flex-shrink-0 flex items-end justify-center mb-2 mt-4 h-[140px]">
        
        {/* Absolute Left ID */}
        <div className="absolute left-[32px] bottom-2 font-sans-custom text-[12px] text-slate-400 font-medium text-left">
          <span className="block mb-1.5 font-bold text-[10px] uppercase tracking-[0.16em] flex items-center gap-1.5 text-slate-400">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verified Certificate
          </span>
          ID: {id || "TRA-DLNUXL"}
        </div>

        {/* Centered Seal */}
        <div className="relative">
          <div className="w-[140px] h-[140px] rounded-full border border-slate-200 flex items-center justify-center p-[4px] relative bg-white shadow-sm z-10">
             <div className="w-full h-full rounded-full border-[1px] border-dashed border-[#D4AF37] flex items-center justify-center p-2">
                <div className="w-full h-full rounded-full bg-[#002855] flex flex-col items-center justify-center text-white relative">
                   <svg className="w-7 h-7 mb-1.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
                   </svg>
                   <span className="font-sans-custom text-[8px] tracking-[0.15em] uppercase text-center leading-[1.4] font-bold text-white">
                     Foundations<br/><span className="text-[#D4AF37]">Mastered</span>
                   </span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

