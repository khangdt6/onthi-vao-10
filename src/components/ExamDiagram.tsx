import React from 'react';
import type { DiagramId } from '../types/study';

interface ExamDiagramProps {
  id: DiagramId;
  caption?: string;
}

export const ExamDiagram: React.FC<ExamDiagramProps> = ({ id, caption }) => {
  return (
    <figure className="my-4 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/60 p-4">
      <div className="w-full max-w-md">{renderSvg(id)}</div>
      {caption && (
        <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

function renderSvg(id: DiagramId): React.ReactNode {
  switch (id) {
    case 'hn2025-cylinder':
      return (
        <svg viewBox="0 0 360 220" className="h-auto w-full" role="img" aria-label="Thùng nước hình trụ">
          {/* Cylinder body */}
          <path d="M95,48 L95,172 A65,18 0 0,0 225,172 L225,48" fill="#EFF6FF" stroke="#1E293B" strokeWidth="1.8" />
          {/* Water removed top zone (40 cm) */}
          <path d="M95,48 L95,84 A65,18 0 0,0 225,84 L225,48" fill="#DBEAFE" fillOpacity="0.45" />
          {/* Remaining water surface */}
          <ellipse cx="160" cy="84" rx="65" ry="18" fill="#BFDBFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Top ellipse */}
          <ellipse cx="160" cy="48" rx="65" ry="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          {/* Bottom dashed back arc */}
          <path d="M95,172 A65,18 0 0,1 225,172" fill="none" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Axis & Radius */}
          <line x1="160" y1="48" x2="160" y2="172" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="160" y1="172" x2="225" y2="172" stroke="#1D4ED8" strokeWidth="1.6" />
          <circle cx="160" cy="172" r="2.5" fill="#1D4ED8" />
          {/* Labels */}
          <text x="188" y="167" fontSize="11" fontWeight="600" fill="#1D4ED8">R = 50 cm</text>
          {/* Total height dimension */}
          <line x1="248" y1="48" x2="248" y2="172" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="242" y1="48" x2="254" y2="48" stroke="#0F172A" strokeWidth="1.2" />
          <line x1="242" y1="172" x2="254" y2="172" stroke="#0F172A" strokeWidth="1.2" />
          <text x="258" y="114" fontSize="12" fontWeight="600" fill="#0F172A">h = 150 cm</text>
          {/* Drop 40cm dimension */}
          <line x1="74" y1="48" x2="74" y2="84" stroke="#DC2626" strokeWidth="1.4" />
          <line x1="68" y1="48" x2="80" y2="48" stroke="#DC2626" strokeWidth="1.4" />
          <line x1="68" y1="84" x2="80" y2="84" stroke="#DC2626" strokeWidth="1.4" />
          <text x="12" y="70" fontSize="11" fontWeight="600" fill="#DC2626">Δh = 40 cm</text>
        </svg>
      );

    case 'hn2025-geometry':
      // Circle O(185,120), R=85
      // A at -115 deg -> (149.1, 43.0)
      // B at 148 deg -> (112.9, 165.0)
      // C at 32 deg -> (257.1, 165.0)  (BC is horizontal y=165!)
      // D is foot of altitude AD on BC -> (149.1, 165.0)
      // E is second intersection of AD (x=149.1) with circle -> y = 120 + sqrt(85^2 - 35.9^2) = 120 + 77.0 = 197.0 -> E(149.1, 197.0)
      // AB vector: (-36.2, 122.0), K = foot of E(149.1, 197.0) on AB:
      // t = ((149.1-149.1)*(-36.2) + (197-43)*122) / (36.2^2 + 122^2) = 18788 / 16194.4 = 1.160 -> K(107.1, 184.5)
      // Line AO: A(149.1,43) to O(185,120), intersects BC (y=165): t = (165-43)/(120-43) = 1.584 -> S(206.0, 165.0)
      // Orthocenter H of ABC: H_x = A_x = 149.1; H_y = 165 - (D_x - B_x)*(C_x - D_x)/(165 - 43) = 165 - 36.2*108/122 = 133.0 -> H(149.1, 133.0)
      // I midpoint of AB: (131.0, 104.0)
      return (
        <svg viewBox="0 0 370 250" className="h-auto w-full" role="img" aria-label="Hình học đề Toán Hà Nội 2025">
          {/* Circle (O) */}
          <circle cx="185" cy="120" r="85" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Triangle ABC */}
          <polygon points="149.1,43 112.9,165 257.1,165" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="1.8" />
          {/* Altitude AD extended to E */}
          <line x1="149.1" y1="43" x2="149.1" y2="197" stroke="#0F172A" strokeWidth="1.4" />
          {/* Extended AB to K */}
          <line x1="112.9" y1="165" x2="107.1" y2="184.5" stroke="#0F172A" strokeWidth="1.3" strokeDasharray="3 2" />
          {/* EK perpendicular to AB */}
          <line x1="149.1" y1="197" x2="107.1" y2="184.5" stroke="#0F766E" strokeWidth="1.5" />
          {/* EC and EB */}
          <line x1="149.1" y1="197" x2="257.1" y2="165" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="149.1" y1="197" x2="112.9" y2="165" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Line AO intersecting BC at S */}
          <line x1="149.1" y1="43" x2="206" y2="165" stroke="#DC2626" strokeWidth="1.4" />
          {/* SI and HK (for part c) */}
          <line x1="206" y1="165" x2="131" y2="104" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="149.1" y1="133" x2="107.1" y2="184.5" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Right angle at D */}
          <polyline points="149.1,156 158.1,156 158.1,165" fill="none" stroke="#0F172A" strokeWidth="1.2" />
          {/* Points */}
          {[
            { x: 149.1, y: 43, label: 'A', dx: -4, dy: -10 },
            { x: 112.9, y: 165, label: 'B', dx: -14, dy: 4 },
            { x: 257.1, y: 165, label: 'C', dx: 8, dy: 5 },
            { x: 149.1, y: 165, label: 'D', dx: 6, dy: 13 },
            { x: 149.1, y: 197, label: 'E', dx: 6, dy: 14 },
            { x: 107.1, y: 184.5, label: 'K', dx: -14, dy: 8 },
            { x: 185, y: 120, label: 'O', dx: 7, dy: -2 },
            { x: 206, y: 165, label: 'S', dx: 4, dy: 14 },
            { x: 149.1, y: 133, label: 'H', dx: -14, dy: -2 },
            { x: 131, y: 104, label: 'I', dx: -13, dy: -2 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.8" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'hcm2025-parabola':
      // y = x^2 / 2, x in [-4, 4], y in [0, 8]
      // Origin at (180, 195), scaleX = 28, scaleY = 19
      return (
        <svg viewBox="0 0 360 225" className="h-auto w-full" role="img" aria-label="Đồ thị Parabol y = x^2 / 2">
          {/* Grid */}
          {[-4, -2, 2, 4].map((x) => (
            <line key={`gx${x}`} x1={180 + x * 28} y1="20" x2={180 + x * 28} y2="205" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[2, 4, 6, 8].map((y) => (
            <line key={`gy${y}`} x1="45" y1={195 - y * 19} x2="315" y2={195 - y * 19} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1="40" y1="195" x2="325" y2="195" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="180" y1="210" x2="180" y2="16" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="325,195 318,191 318,199" fill="#0F172A" />
          <polygon points="180,16 176,23 184,23" fill="#0F172A" />
          <text x="328" y="199" fontSize="12" fontWeight="700" fill="#0F172A">x</text>
          <text x="187" y="22" fontSize="12" fontWeight="700" fill="#0F172A">y</text>
          <text x="166" y="210" fontSize="11" fontWeight="600" fill="#475569">O</text>
          {/* Dashed projections */}
          <line x1="68" y1="43" x2="292" y2="43" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="68" y1="43" x2="68" y2="195" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="292" y1="43" x2="292" y2="195" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="124" y1="157" x2="236" y2="157" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="124" y1="157" x2="124" y2="195" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="236" y1="157" x2="236" y2="195" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Parabola path: Q control point for exact parabola from (-4,8) to (4,8) through (0,0) is (0,-8) */}
          <path d="M 68 43 Q 180 347 292 43" fill="none" stroke="#1D4ED8" strokeWidth="2.4" />
          {/* Axis numbers */}
          <text x="61" y="210" fontSize="10" fill="#475569">-4</text>
          <text x="117" y="210" fontSize="10" fill="#475569">-2</text>
          <text x="233" y="210" fontSize="10" fill="#475569">2</text>
          <text x="289" y="210" fontSize="10" fill="#475569">4</text>
          <text x="186" y="160" fontSize="10" fill="#475569">2</text>
          <text x="186" y="47" fontSize="10" fill="#475569">8</text>
          {/* Points */}
          {[
            [68, 43],
            [124, 157],
            [180, 195],
            [236, 157],
            [292, 43],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#1D4ED8" />
          ))}
          <text x="255" y="34" fontSize="12" fontWeight="700" fill="#1D4ED8">(P): y = x²/2</text>
        </svg>
      );

    case 'hcm2025-piechart': {
      // A: 25% (0..90 deg), B: 15% (90..144 deg), C: 33% (144..262.8 deg), D: 27% (262.8..360 deg)
      const cx = 115;
      const cy = 110;
      const r = 78;
      const polar = (deg: number) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
      };
      const slice = (start: number, end: number) => {
        const [x1, y1] = polar(start);
        const [x2, y2] = polar(end);
        const large = end - start > 180 ? 1 : 0;
        return `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
      };
      return (
        <svg viewBox="0 0 360 215" className="h-auto w-full" role="img" aria-label="Biểu đồ hình quạt tròn bảo hiểm">
          <path d={slice(0, 90)} fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />
          <path d={slice(90, 144)} fill="#F43F5E" stroke="#FFFFFF" strokeWidth="2" />
          <path d={slice(144, 262.8)} fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
          <path d={slice(262.8, 360)} fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          {/* Percent labels on slices */}
          <text x="148" y="82" fontSize="12" fontWeight="700" fill="#FFFFFF">25%</text>
          <text x="145" y="148" fontSize="12" fontWeight="700" fill="#FFFFFF">15%</text>
          <text x="64" y="138" fontSize="12" fontWeight="700" fill="#FFFFFF">33%</text>
          <text x="74" y="75" fontSize="12" fontWeight="700" fill="#FFFFFF">27%</text>
          {/* Legend */}
          <g transform="translate(215, 45)">
            <text x="0" y="0" fontSize="12" fontWeight="700" fill="#0F172A">Tổng: 300 gói</text>
            {[
              { color: '#3B82F6', label: 'Loại A: 25% (75 gói)' },
              { color: '#F43F5E', label: 'Loại B: 15% (45 gói)' },
              { color: '#10B981', label: 'Loại C: 33% (99 gói)' },
              { color: '#F59E0B', label: 'Loại D: 27% (81 gói)' },
            ].map((item, idx) => (
              <g key={item.label} transform={`translate(0, ${22 + idx * 26})`}>
                <rect x="0" y="-10" width="12" height="12" rx="2.5" fill={item.color} />
                <text x="18" y="0" fontSize="11.5" fontWeight="500" fill="#334155">{item.label}</text>
              </g>
            ))}
          </g>
        </svg>
      );
    }

    case 'hcm2025-tennis':
      return (
        <svg viewBox="0 0 380 215" className="h-auto w-full" role="img" aria-label="Hộp bóng tennis và thùng giấy 3x4">
          {/* Left: Cylindrical tube with 4 tennis balls */}
          <rect x="42" y="28" width="44" height="160" rx="6" fill="#F8FAFC" stroke="#1E293B" strokeWidth="1.6" />
          {[48, 88, 128, 168].map((cy, idx) => (
            <g key={idx}>
              <circle cx="64" cy={cy} r="19" fill="#BEF264" stroke="#4D7C0F" strokeWidth="1.4" />
              <path d={`M 50 ${cy - 8} Q 64 ${cy} 50 ${cy + 8}`} fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
              <path d={`M 78 ${cy - 8} Q 64 ${cy} 78 ${cy + 8}`} fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
            </g>
          ))}
          <text x="95" y="112" fontSize="11" fontWeight="600" fill="#0F172A">h = 8R = 26 cm</text>
          <text x="36" y="204" fontSize="11" fontWeight="600" fill="#475569">d = 6,5 cm</text>
          {/* Right: Top view of carton box 4x3 = 12 tubes */}
          <rect x="195" y="42" width="152" height="114" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => (
              <circle
                key={`${col}-${row}`}
                cx={214 + col * 38}
                cy={61 + row * 38}
                r="17"
                fill="#BEF264"
                stroke="#4D7C0F"
                strokeWidth="1.3"
              />
            ))
          )}
          <text x="234" y="34" fontSize="11" fontWeight="600" fill="#92400E">Dài: 4 × 6,5 = 26 cm</text>
          <text x="198" y="174" fontSize="11" fontWeight="600" fill="#92400E">Rộng: 3 × 6,5 = 19,5 cm (12 hộp)</text>
        </svg>
      );

    case 'hcm2025-square':
      return (
        <svg viewBox="0 0 340 215" className="h-auto w-full" role="img" aria-label="Công viên hình vuông ABCD">
          {/* Square ABCD */}
          <rect x="85" y="34" width="145" height="145" fill="#F0FDF4" stroke="#0F172A" strokeWidth="1.8" />
          {/* E on DC (DE = 0.6*145 = 87 -> x=172) and F on AB (AF = 0.5*145 = 72.5 -> x=157.5) */}
          <line x1="85" y1="34" x2="172" y2="179" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="85" y1="34" x2="157.5" y2="34" stroke="#DC2626" strokeWidth="2.4" />
          {/* Direction arrows */}
          <text x="108" y="25" fontSize="11" fontWeight="700" fill="#DC2626">Hòa →</text>
          <text x="45" y="75" fontSize="11" fontWeight="700" fill="#0F766E">Bình ↓</text>
          {/* Measurements */}
          <text x="136" y="114" fontSize="11.5" fontWeight="700" fill="#1D4ED8">1 km</text>
          <text x="108" y="48" fontSize="11" fontWeight="700" fill="#DC2626">0,4 km</text>
          <text x="238" y="110" fontSize="12" fontWeight="600" fill="#0F172A">a (km)</text>
          {/* Right angle at D */}
          <polyline points="85,169 95,169 95,179" fill="none" stroke="#0F172A" strokeWidth="1.2" />
          {/* Points */}
          {[
            { x: 85, y: 34, label: 'A', dx: -15, dy: -4 },
            { x: 230, y: 34, label: 'B', dx: 8, dy: -4 },
            { x: 230, y: 179, label: 'C', dx: 8, dy: 12 },
            { x: 85, y: 179, label: 'D', dx: -15, dy: 12 },
            { x: 172, y: 179, label: 'E', dx: -3, dy: 16 },
            { x: 157.5, y: 34, label: 'F', dx: -3, dy: -9 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="3" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'hcm2025-geometry':
      // Exact geometry for OA = 2R!
      // O(225, 115), R = 75 -> A(75, 115) (since OA = 150 = 2R)
      // Angle BAO = 30 deg -> B(187.5, 50.05), C(187.5, 179.95)
      // H = AO ∩ BC = (187.5, 115)
      // Diameter BD -> D = 2*O - B = (262.5, 179.95)
      // Line AD from (75,115) to (262.5, 179.95): direction (187.5, 64.95), length^2 = 39375
      // E on circle & AD: parameter t = 1 - 2*(O-A)·d / |d|^2? Let's use exact:
      // Vector A->D = (187.5, 64.95). AD = sqrt(7)*R. AE = AB^2/AD = 3R^2 / (sqrt(7)R) = (3/7)*AD!
      // So E = A + (3/7)*(D - A) = (75 + 80.36, 115 + 27.84) = (155.4, 142.8)
      return (
        <svg viewBox="0 0 360 230" className="h-auto w-full" role="img" aria-label="Đường tròn (O;R), hai tiếp tuyến AB, AC, đường kính BD">
          {/* Circle (O) */}
          <circle cx="225" cy="115" r="75" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.7" />
          {/* Tangents AB, AC */}
          <line x1="75" y1="115" x2="187.5" y2="50.05" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="75" y1="115" x2="187.5" y2="179.95" stroke="#0F172A" strokeWidth="1.8" />
          {/* AO, BC */}
          <line x1="75" y1="115" x2="225" y2="115" stroke="#0F172A" strokeWidth="1.4" />
          <line x1="187.5" y1="50.05" x2="187.5" y2="179.95" stroke="#0F172A" strokeWidth="1.4" />
          {/* Diameter BD & Secant AD */}
          <line x1="187.5" y1="50.05" x2="262.5" y2="179.95" stroke="#0F766E" strokeWidth="1.6" />
          <line x1="75" y1="115" x2="262.5" y2="179.95" stroke="#DC2626" strokeWidth="1.5" />
          {/* BE, HE, HD */}
          <line x1="187.5" y1="50.05" x2="155.4" y2="142.8" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="187.5" y1="115" x2="155.4" y2="142.8" stroke="#9333EA" strokeWidth="1.3" />
          <line x1="187.5" y1="115" x2="262.5" y2="179.95" stroke="#9333EA" strokeWidth="1.3" />
          {/* Right angle at H */}
          <polyline points="178.5,115 178.5,106 187.5,106" fill="none" stroke="#0F172A" strokeWidth="1.1" />
          {/* Points */}
          {[
            { x: 75, y: 115, label: 'A', dx: -15, dy: 4 },
            { x: 187.5, y: 50.05, label: 'B', dx: -4, dy: -10 },
            { x: 187.5, y: 179.95, label: 'C', dx: -6, dy: 15 },
            { x: 262.5, y: 179.95, label: 'D', dx: 6, dy: 14 },
            { x: 225, y: 115, label: 'O', dx: 7, dy: 4 },
            { x: 187.5, y: 115, label: 'H', dx: 5, dy: -6 },
            { x: 155.4, y: 142.8, label: 'E', dx: -13, dy: 12 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.9" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'dn2025-buildings':
      return (
        <svg viewBox="0 0 360 210" className="h-auto w-full" role="img" aria-label="Đo khoảng cách hai tòa nhà X và Y">
          {/* Ground */}
          <line x1="20" y1="185" x2="340" y2="185" stroke="#64748B" strokeWidth="2" />
          {/* Building X */}
          <rect x="40" y="65" width="60" height="120" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.6" />
          <text x="46" y="56" fontSize="11.5" fontWeight="700" fill="#0F172A">Tòa nhà X</text>
          {/* Building Y */}
          <rect x="255" y="30" width="65" height="155" fill="#DBEAFE" stroke="#1E293B" strokeWidth="1.6" />
          <text x="260" y="22" fontSize="11.5" fontWeight="700" fill="#0F172A">Tòa nhà Y</text>
          {/* Triangle ABC: A(100,120), B(255,120), C(255,45) */}
          <polygon points="100,120 255,120 255,45" fill="#EFF6FF" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="1.7" />
          {/* Angle 30 deg arc */}
          <path d="M 134 120 A 34 34 0 0 0 130.5 105" fill="none" stroke="#DC2626" strokeWidth="1.6" />
          <text x="139" y="114" fontSize="11.5" fontWeight="700" fill="#DC2626">30°</text>
          {/* Right angle at B */}
          <polyline points="245,120 245,110 255,110" fill="none" stroke="#1D4ED8" strokeWidth="1.2" />
          {/* Labels */}
          <text x="86" y="124" fontSize="12" fontWeight="700" fill="#0F172A">A</text>
          <text x="260" y="124" fontSize="12" fontWeight="700" fill="#0F172A">B</text>
          <text x="260" y="48" fontSize="12" fontWeight="700" fill="#0F172A">C</text>
          <text x="262" y="88" fontSize="11.5" fontWeight="700" fill="#1D4ED8">7 m</text>
          <text x="162" y="137" fontSize="11.5" fontWeight="600" fill="#0F766E">AB ≈ 12,1 m</text>
        </svg>
      );

    case 'dn2025-barchart': {
      const items = [
        { name: 'Hạn hán', val: 6 },
        { name: 'Bệnh dịch', val: 9 },
        { name: 'Lũ lụt', val: 71 },
        { name: 'Sạt lở', val: 6 },
        { name: 'Bão', val: 94 },
      ];
      return (
        <svg viewBox="0 0 380 215" className="h-auto w-full" role="img" aria-label="Biểu đồ cột số lượng thiên tai">
          <text x="190" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
            Số lượng thiên tai tại Việt Nam (1990–2021)
          </text>
          {/* Axes */}
          <line x1="42" y1="32" x2="42" y2="178" stroke="#334155" strokeWidth="1.5" />
          <line x1="42" y1="178" x2="360" y2="178" stroke="#334155" strokeWidth="1.5" />
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = 178 - (tick / 100) * 135;
            return (
              <g key={tick}>
                <line x1="42" y1={y} x2="355" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                <text x="36" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B">{tick}</text>
              </g>
            );
          })}
          {items.map((item, idx) => {
            const h = (item.val / 100) * 135;
            const x = 60 + idx * 60;
            const y = 178 - h;
            return (
              <g key={item.name}>
                <rect x={x} y={y} width="34" height={h} rx="3" fill={item.val === 94 ? '#DC2626' : '#2563EB'} />
                <text x={x + 17} y={y - 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">
                  {item.val}
                </text>
                <text x={x + 17} y="195" textAnchor="middle" fontSize="10.5" fontWeight="500" fill="#334155">
                  {item.name}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'dn2025-parabola':
      // y = -x^2 / 2, x in [-2, 2], y in [0, -2]
      // Origin at (180, 48), scaleX = 50, scaleY = 55
      return (
        <svg viewBox="0 0 360 205" className="h-auto w-full" role="img" aria-label="Đồ thị Parabol y = -1/2 x^2">
          {/* Axes */}
          <line x1="40" y1="48" x2="320" y2="48" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="180" y1="192" x2="180" y2="18" stroke="#0F172A" strokeWidth="1.6" />
          <polygon points="320,48 313,44 313,52" fill="#0F172A" />
          <polygon points="180,18 176,25 184,25" fill="#0F172A" />
          <text x="324" y="52" fontSize="12" fontWeight="700" fill="#0F172A">x</text>
          <text x="187" y="24" fontSize="12" fontWeight="700" fill="#0F172A">y</text>
          <text x="166" y="42" fontSize="11" fontWeight="600" fill="#475569">O</text>
          {/* Dashed projections */}
          <line x1="80" y1="158" x2="280" y2="158" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="80" y1="48" x2="80" y2="158" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="280" y1="48" x2="280" y2="158" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Downward parabola from (-2,-2) -> (80,158) to (2,-2) -> (280,158) through (180,48): Q(180, -62) */}
          <path d="M 80 158 Q 180 -62 280 158" fill="none" stroke="#9F1239" strokeWidth="2.4" />
          <text x="72" y="40" fontSize="10" fill="#475569">-2</text>
          <text x="125" y="40" fontSize="10" fill="#475569">-1</text>
          <text x="228" y="40" fontSize="10" fill="#475569">1</text>
          <text x="277" y="40" fontSize="10" fill="#475569">2</text>
          <text x="186" y="162" fontSize="10" fill="#475569">-2</text>
          {[
            [80, 158],
            [130, 75.5],
            [180, 48],
            [230, 75.5],
            [280, 158],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#9F1239" />
          ))}
          <text x="235" y="180" fontSize="12" fontWeight="700" fill="#9F1239">(P): y = -x²/2</text>
        </svg>
      );

    case 'dn2025-geometry':
      // Circle O(185,120), R=85
      // A(149, 43), B(113, 165), C(257, 165)
      // D(149, 165), H(149, 133)
      // E foot of B(113,165) on AC: A(149,43)->C(257,165) v=(108,122), |v|^2=26548
      // t = ((113-149)*108 + (165-43)*122)/26548 = (-3888 + 14884)/26548 = 0.414 -> E(193.7, 93.5)
      // F foot of C(257,165) on AB: A(149,43)->B(113,165) u=(-36,122), |u|^2=16180
      // t = ((257-149)*(-36) + (165-43)*122)/16180 = (-3888 + 14884)/16180 = 0.680 -> F(124.5, 126.0)
      return (
        <svg viewBox="0 0 360 235" className="h-auto w-full" role="img" aria-label="Tam giác ABC nội tiếp (O), 3 đường cao AD, BE, CF">
          <circle cx="185" cy="120" r="85" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <polygon points="149,43 113,165 257,165" fill="#EFF6FF" fillOpacity="0.4" stroke="#0F172A" strokeWidth="1.8" />
          {/* Altitudes AD, BE, CF */}
          <line x1="149" y1="43" x2="149" y2="165" stroke="#0F766E" strokeWidth="1.4" />
          <line x1="113" y1="165" x2="193.7" y2="93.5" stroke="#0F766E" strokeWidth="1.4" />
          <line x1="257" y1="165" x2="124.5" y2="126" stroke="#0F766E" strokeWidth="1.4" />
          {/* Segment EF */}
          <line x1="193.7" y1="93.5" x2="124.5" y2="126" stroke="#DC2626" strokeWidth="1.6" />
          {/* Right angle at D */}
          <polyline points="149,156 158,156 158,165" fill="none" stroke="#0F172A" strokeWidth="1.1" />
          {/* Points */}
          {[
            { x: 149, y: 43, label: 'A', dx: -4, dy: -10 },
            { x: 113, y: 165, label: 'B', dx: -14, dy: 6 },
            { x: 257, y: 165, label: 'C', dx: 8, dy: 6 },
            { x: 149, y: 165, label: 'D', dx: -4, dy: 15 },
            { x: 193.7, y: 93.5, label: 'E', dx: 7, dy: -3 },
            { x: 124.5, y: 126, label: 'F', dx: -14, dy: 2 },
            { x: 149, y: 133, label: 'H', dx: 5, dy: -4 },
            { x: 185, y: 120, label: 'O', dx: 6, dy: 4 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.8" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'dn2025-crow-cylinder':
      return (
        <svg viewBox="0 0 360 215" className="h-auto w-full" role="img" aria-label="Bình nước hình trụ và các viên bi cầu">
          {/* Cylinder */}
          <path d="M115,36 L115,176 A45,13 0 0,0 205,176 L205,36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.8" />
          {/* Target water level 12 cm */}
          <path d="M115,56 L115,176 A45,13 0 0,0 205,176 L205,56" fill="#DBEAFE" fillOpacity="0.45" />
          <ellipse cx="160" cy="56" rx="45" ry="12" fill="none" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Initial water level 8 cm */}
          <path d="M115,96 L115,176 A45,13 0 0,0 205,176 L205,96" fill="#93C5FD" fillOpacity="0.65" />
          <ellipse cx="160" cy="96" rx="45" ry="12" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.4" />
          {/* Top rim */}
          <ellipse cx="160" cy="36" rx="45" ry="12" fill="none" stroke="#1E293B" strokeWidth="1.8" />
          {/* Marbles at bottom */}
          {[136, 156, 176, 146, 166].map((mx, idx) => (
            <circle key={idx} cx={mx} cy={idx < 3 ? 168 : 154} r="9" fill="#64748B" stroke="#1E293B" strokeWidth="1.2" />
          ))}
          {/* Labels */}
          <text x="218" y="60" fontSize="11" fontWeight="700" fill="#DC2626">Mực đích: 12 cm</text>
          <text x="218" y="100" fontSize="11" fontWeight="700" fill="#1D4ED8">Mực đầu: 8 cm</text>
          <text x="218" y="142" fontSize="11" fontWeight="600" fill="#334155">Bình: h = 14 cm, R = 2 cm</text>
          <text x="218" y="164" fontSize="11" fontWeight="600" fill="#334155">Bi cầu: d = 2 cm (r = 1 cm)</text>
        </svg>
      );

    case 'anh-hn-signs':
      return (
        <svg viewBox="0 0 380 155" className="h-auto w-full" role="img" aria-label="Biển báo và thông báo Tiếng Anh GDPT 2018">
          {/* Left: Non-potable water sign */}
          <g transform="translate(15, 10)">
            <rect x="0" y="0" width="150" height="135" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <circle cx="75" cy="58" r="36" fill="#FEF2F2" stroke="#DC2626" strokeWidth="5" />
            {/* Faucet + glass icon */}
            <path d="M58,46 L76,46 L76,55" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <path d="M68,62 L84,62 L81,76 L71,76 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.8" />
            <line x1="50" y1="33" x2="100" y2="83" stroke="#DC2626" strokeWidth="5" />
            <text x="75" y="116" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#DC2626">
              DO NOT DRINK
            </text>
          </g>
          {/* Right: Dance Class Notice */}
          <g transform="translate(185, 10)">
            <rect x="0" y="0" width="180" height="135" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
            <rect x="0" y="0" width="180" height="28" rx="9" fill="#D97706" />
            <text x="90" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">
              NOTICE · DANCE CLASS
            </text>
            <text x="90" y="54" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
              Room 102 is being repaired.
            </text>
            <text x="90" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
              This week&apos;s class will be held
            </text>
            <text x="90" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">
              in the School Hall (6:30 p.m.)
            </text>
            <text x="90" y="118" textAnchor="middle" fontSize="10" fill="#64748B">
              Next week: back to Room 102
            </text>
          </g>
        </svg>
      );

    case 'ag2025-coil':
      return (
        <svg viewBox="0 0 380 205" className="h-auto w-full" role="img" aria-label="Cuộn thép hình trụ rỗng An Giang 2025">
          {/* Outer cylinder body */}
          <path d="M125,35 L255,35 A32,68 0 0,1 255,171 L125,171" fill="#CBD5E1" stroke="#0F172A" strokeWidth="1.8" />
          {/* Left face outer ellipse */}
          <ellipse cx="125" cy="103" rx="32" ry="68" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.8" />
          {/* Left face inner hole ellipse */}
          <ellipse cx="125" cy="103" rx="11" ry="23" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Dimension arrows */}
          <line x1="125" y1="20" x2="255" y2="20" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="125" y1="15" x2="125" y2="25" stroke="#0F172A" strokeWidth="1.3" />
          <line x1="255" y1="15" x2="255" y2="25" stroke="#0F172A" strokeWidth="1.3" />
          <text x="190" y="15" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Khổ ngang L = 1,25 m</text>
          {/* Outer diameter */}
          <line x1="305" y1="35" x2="305" y2="171" stroke="#DC2626" strokeWidth="1.4" />
          <line x1="299" y1="35" x2="311" y2="35" stroke="#DC2626" strokeWidth="1.4" />
          <line x1="299" y1="171" x2="311" y2="171" stroke="#DC2626" strokeWidth="1.4" />
          <text x="313" y="107" fontSize="11.5" fontWeight="700" fill="#DC2626">D = 1,8 m</text>
          {/* Inner diameter */}
          <line x1="72" y1="80" x2="72" y2="126" stroke="#1D4ED8" strokeWidth="1.4" />
          <line x1="66" y1="80" x2="78" y2="80" stroke="#1D4ED8" strokeWidth="1.4" />
          <line x1="66" y1="126" x2="78" y2="126" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="12" y="107" fontSize="11" fontWeight="700" fill="#1D4ED8">d = 0,6 m</text>
          <text x="190" y="194" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Khối lượng riêng thép: 7 850 kg/m³</text>
        </svg>
      );

    case 'na2025-bowl':
      return (
        <svg viewBox="0 0 380 195" className="h-auto w-full" role="img" aria-label="Bình trụ nước chè xanh và bát nửa hình cầu">
          {/* Left: Cylindrical bottle R=4, h=10 */}
          <path d="M52,38 L52,158 A36,10 0 0,0 124,158 L124,38" fill="#BBF7D0" fillOpacity="0.65" stroke="#166534" strokeWidth="1.8" />
          <ellipse cx="88" cy="38" rx="36" ry="10" fill="#DCFCE7" stroke="#166534" strokeWidth="1.6" />
          <line x1="88" y1="158" x2="124" y2="158" stroke="#166534" strokeWidth="1.4" />
          <text x="88" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">Bình trụ: R = 4 cm, h = 10 cm</text>
          {/* Arrow */}
          <path d="M148,100 L192,100" stroke="#0F172A" strokeWidth="2" />
          <polygon points="196,100 187,95 187,105" fill="#0F172A" />
          <text x="170" y="90" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">Đổ sang</text>
          {/* Right: Hemisphere bowl R=6 */}
          <path d="M218,86 A64,64 0 0,0 346,86 Z" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
          <ellipse cx="282" cy="86" rx="64" ry="14" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="282" y1="86" x2="346" y2="86" stroke="#DC2626" strokeWidth="1.5" />
          <circle cx="282" cy="86" r="2.8" fill="#DC2626" />
          <text x="314" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#DC2626">R = 6 cm</text>
          <text x="282" y="178" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">Bát nửa hình cầu (R = 6 cm)</text>
        </svg>
      );

    case 'chuyen-khtn-2025':
      // Isosceles triangle ABC at A(185, 28), B(55, 195), C(315, 195), O(185, 195)
      // Distance from O(185,195) to AB: line AB passes through (185,28) and (55,195)
      // vec AB = (-130, 167), |AB| = 211.63. r = 130 * 167 / 211.63 = 102.58 -> wait, let's scale cleanly:
      // A(185, 34), B(65, 188), C(305, 188), O(185, 188)
      // vec AB = (-120, 154), |AB| = 195.23, r = 120*154/195.23 = 94.66
      // Q on AB: O + r * normal(-154,-120)/195.23 = (185 - 74.7, 188 - 58.2) = (110.3, 129.8)
      // R on AC: (259.7, 129.8)
      // P on circle (O, r=94.66) at angle -72 deg (top-right): (185 + 29.25, 188 - 90.0) = (214.3, 98.0)
      // Tangent at P: normal (0.309, -0.951) -> 0.309*(x-214.3) - 0.951*(y-98.0) = 0 -> y = 98 + 0.325*(x - 214.3)
      // Intersect with AB (y = 34 + 1.283*(185 - x) = 271.4 - 1.283x): 98 + 0.325x - 69.6 = 271.4 - 1.283x -> 1.608x = 243 -> x=151.1, y=77.5 -> F(151.1, 77.5)
      // Intersect with AC (y = 34 + 1.283*(x - 185) = 1.283x - 203.4): 28.4 + 0.325x = 1.283x - 203.4 -> 0.958x = 231.8 -> x=242.0, y=107.0 -> E(242.0, 107.0)
      return (
        <svg viewBox="0 0 370 230" className="h-auto w-full" role="img" aria-label="Hình học Chuyên KHTN 2025">
          {/* Circle (O) */}
          <path d="M 90.3 188 A 94.7 94.7 0 0 1 279.7 188" fill="#EFF6FF" fillOpacity="0.4" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 90.3 188 A 94.7 94.7 0 0 0 279.7 188" fill="none" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 3" />
          {/* Triangle ABC */}
          <polygon points="185,34 65,188 305,188" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          {/* Tangent EF touching (O) at P */}
          <line x1="151.1" y1="77.5" x2="242" y2="107" stroke="#DC2626" strokeWidth="1.8" />
          {/* Radii OQ, OR, OP */}
          <line x1="185" y1="188" x2="110.3" y2="129.8" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="185" y1="188" x2="259.7" y2="129.8" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="185" y1="188" x2="214.3" y2="98" stroke="#0F766E" strokeWidth="1.5" />
          {/* OF, OE */}
          <line x1="185" y1="188" x2="151.1" y2="77.5" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 2" />
          <line x1="185" y1="188" x2="242" y2="107" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 2" />
          {/* Points */}
          {[
            { x: 185, y: 34, label: 'A', dx: -4, dy: -10 },
            { x: 65, y: 188, label: 'B', dx: -14, dy: 8 },
            { x: 305, y: 188, label: 'C', dx: 8, dy: 8 },
            { x: 185, y: 188, label: 'O', dx: -4, dy: 16 },
            { x: 110.3, y: 129.8, label: 'Q', dx: -16, dy: 2 },
            { x: 259.7, y: 129.8, label: 'R', dx: 7, dy: 2 },
            { x: 151.1, y: 77.5, label: 'F', dx: -15, dy: -2 },
            { x: 242, y: 107, label: 'E', dx: 8, dy: -2 },
            { x: 214.3, y: 98, label: 'P', dx: 2, dy: -9 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.8" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'chuyen-ptnk-2025':
      // Circle O(185, 118), R=84
      // A at -110 deg -> (156.3, 39.1)
      // B at 152 deg -> (110.8, 157.4)
      // C at 28 deg -> (259.2, 157.4)
      // D on minor arc AC at -35 deg -> (253.8, 69.8)
      // Midpoint of BD: ((110.8+253.8)/2, (157.4+69.8)/2) = (182.3, 113.6), perp bisector goes through O(185,118) -> F on AB:
      // Actually any perp bisector of chord BD passes through O! Let's intersect line O->M_BD with AB:
      // M_BD = (182.3, 113.6), dir O->M_BD = (-2.7, -4.4). Intersect with AB (A(156.3,39.1) to B(110.8,157.4)):
      // Better yet: angle of M_BD from O is atan2(-4.4, -2.7) = -121.5 deg; ray from O at -121.5 deg hits AB near F(136.5, 90.5)
      // Ray from O perp to DC (D(253.8,69.8), C(259.2,157.4)): M_DC = (256.5, 113.6), ray O->M_DC hits AC near E(221.5, 113.8)
      return (
        <svg viewBox="0 0 370 235" className="h-auto w-full" role="img" aria-label="Hình học Chuyên Phổ Thông Năng Khiếu 2025">
          <circle cx="185" cy="118" r="84" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Triangle ABC */}
          <polygon points="156.3,39.1 110.8,157.4 259.2,157.4" fill="#EFF6FF" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.8" />
          {/* Chords BD, CD */}
          <line x1="110.8" y1="157.4" x2="253.8" y2="69.8" stroke="#0F766E" strokeWidth="1.4" />
          <line x1="259.2" y1="157.4" x2="253.8" y2="69.8" stroke="#0F766E" strokeWidth="1.4" />
          {/* Perp bisectors OF, OE */}
          <line x1="185" y1="118" x2="136.5" y2="90.5" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 3" />
          <line x1="185" y1="118" x2="256.5" y2="113.6" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Cyclic quad AFED */}
          <polygon points="156.3,39.1 136.5,90.5 221.5,113.8 253.8,69.8" fill="#FEF2F2" fillOpacity="0.55" stroke="#DC2626" strokeWidth="1.6" />
          {/* Points */}
          {[
            { x: 156.3, y: 39.1, label: 'A', dx: -4, dy: -10 },
            { x: 110.8, y: 157.4, label: 'B', dx: -14, dy: 8 },
            { x: 259.2, y: 157.4, label: 'C', dx: 8, dy: 8 },
            { x: 253.8, y: 69.8, label: 'D', dx: 8, dy: -4 },
            { x: 185, y: 118, label: 'O', dx: -4, dy: 16 },
            { x: 136.5, y: 90.5, label: 'F', dx: -14, dy: -2 },
            { x: 221.5, y: 113.8, label: 'E', dx: 6, dy: 13 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.8" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="12" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'chuyen-haiphong-2025':
      // Triangle ABC with incircle (I, r=48)
      // Let I(175, 140), r=48 -> BC is y=188, D(175, 188)
      // Touchpoints F on AB at angle -150 deg -> (133.4, 116), E on AC at angle -40 deg -> (211.8, 109.1)
      // Tangent at F: -0.866(x-133.4) - 0.5(y-116) = 0 -> B(y=188): -0.866(x-133.4) = 36 -> x = 91.8 -> B(91.8, 188)
      // Tangent at E: 0.766(x-211.8) - 0.643(y-109.1) = 0 -> C(y=188): 0.766(x-211.8) = 50.7 -> x = 278.0 -> C(278, 188)
      // A = intersection of AB and AC: (161.2, 67.9)
      // Midpoint M of EF: ((133.4+211.8)/2, (116+109.1)/2) = (172.6, 112.6)
      // Ray DM intersects incircle at H: D(175,188) -> M(172.6,112.6) almost vertical -> H(171.9, 92.1)
      // Ray AH intersects incircle at P
      return (
        <svg viewBox="0 0 370 220" className="h-auto w-full" role="img" aria-label="Đường tròn nội tiếp (I) Chuyên Trần Phú Hải Phòng 2025">
          {/* Triangle ABC */}
          <polygon points="161.2,67.9 91.8,188 278,188" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
          {/* Incircle (I) */}
          <circle cx="175" cy="140" r="48" fill="#EFF6FF" fillOpacity="0.5" stroke="#1D4ED8" strokeWidth="1.7" />
          {/* EF and AI */}
          <line x1="133.4" y1="116" x2="211.8" y2="109.1" stroke="#DC2626" strokeWidth="1.7" />
          <line x1="161.2" y1="67.9" x2="175" y2="140" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 3" />
          {/* DM extended to H */}
          <line x1="175" y1="188" x2="171.9" y2="92.1" stroke="#0F766E" strokeWidth="1.6" />
          {/* AH extended to P (approx on bottom-right of circle: 196, 183) */}
          <line x1="161.2" y1="67.9" x2="195.8" y2="183.3" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="4 2" />
          {/* DP parallel to EF */}
          <line x1="175" y1="188" x2="195.8" y2="183.3" stroke="#DC2626" strokeWidth="1.5" />
          {/* Points */}
          {[
            { x: 161.2, y: 67.9, label: 'A', dx: -4, dy: -10 },
            { x: 91.8, y: 188, label: 'B', dx: -14, dy: 8 },
            { x: 278, y: 188, label: 'C', dx: 8, dy: 8 },
            { x: 175, y: 140, label: 'I', dx: 7, dy: 4 },
            { x: 175, y: 188, label: 'D', dx: -5, dy: 15 },
            { x: 211.8, y: 109.1, label: 'E', dx: 7, dy: -3 },
            { x: 133.4, y: 116, label: 'F', dx: -14, dy: -3 },
            { x: 172.6, y: 112.6, label: 'M', dx: -13, dy: -6 },
            { x: 171.9, y: 92.1, label: 'H', dx: 6, dy: -4 },
            { x: 195.8, y: 183.3, label: 'P', dx: 6, dy: 14 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.7" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="11.5" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'chuyen-hue-2025':
      // Acute triangle ABC with AC > AB: A(142, 42), B(78, 182), C(302, 182)
      // Midpoint M of BC = (190, 182)
      // Angle bisector AD: |AB| = sqrt(64^2+140^2)=153.9, |AC| = sqrt(160^2+140^2)=212.6
      // D on BC: x_D = 78 + 224 * 153.9 / (153.9+212.6) = 78 + 94.1 = 172.1 -> D(172.1, 182)
      // Circumcircle (I) of ADM: passes through D(172.1,182), M(190,182) -> I_x = 181.05
      // A(142,42): (142-181.05)^2 + (42-I_y)^2 = (172.1-181.05)^2 + (182-I_y)^2
      // 1524.9 + 1764 - 84 I_y = 80.1 + 33124 - 364 I_y -> 280 I_y = 29915.2 -> I_y = 106.8 -> I(181.1, 106.8), r = 75.7
      // Intersect circle (I) with AB (dir (-64,140)) and AC (dir (160,140)) -> E on AB ~(115.6, 99.8), F on AC ~(249.6, 136.2)
      return (
        <svg viewBox="0 0 370 225" className="h-auto w-full" role="img" aria-label="Hình học Chuyên TP. Huế 2025">
          {/* Circumcircle (I) of ADM */}
          <circle cx="181.1" cy="106.8" r="75.7" fill="#EFF6FF" fillOpacity="0.4" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Triangle ABC */}
          <polygon points="142,42 78,182 302,182" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          {/* Angle bisector AD & Median AM */}
          <line x1="142" y1="42" x2="172.1" y2="182" stroke="#0F766E" strokeWidth="1.5" />
          <line x1="142" y1="42" x2="190" y2="182" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Chord EF & midpoint N */}
          <line x1="115.6" y1="99.8" x2="249.6" y2="136.2" stroke="#DC2626" strokeWidth="1.6" />
          {/* Line MN */}
          <line x1="190" y1="182" x2="182.6" y2="118" stroke="#9333EA" strokeWidth="1.3" strokeDasharray="3 2" />
          {/* Points */}
          {[
            { x: 142, y: 42, label: 'A', dx: -4, dy: -10 },
            { x: 78, y: 182, label: 'B', dx: -14, dy: 8 },
            { x: 302, y: 182, label: 'C', dx: 8, dy: 8 },
            { x: 172.1, y: 182, label: 'D', dx: -8, dy: 15 },
            { x: 190, y: 182, label: 'M', dx: 4, dy: 15 },
            { x: 181.1, y: 106.8, label: 'I', dx: 7, dy: -4 },
            { x: 115.6, y: 99.8, label: 'E', dx: -15, dy: 0 },
            { x: 249.6, y: 136.2, label: 'F', dx: 8, dy: -2 },
            { x: 182.6, y: 118, label: 'N', dx: -14, dy: 10 },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="2.7" fill="#0F172A" />
              <text x={pt.x + pt.dx} y={pt.y + pt.dy} fontSize="11.5" fontWeight="700" fill="#0F172A">
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
