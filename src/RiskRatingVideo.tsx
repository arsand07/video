import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';

// === KONFIGURASI WARNA & DATA ===
const NAVY = '#0F3673';
const NAVY_MID = '#1D4ED8';
const NAVY_SOFT = '#E0EBFA';
const GREEN = '#16A34A';
const GREEN_BRIGHT = '#22C55E';
const GREEN_SOFT = '#DCFCE7';
const YELLOW = '#F59E0B';
const YELLOW_BRIGHT = '#FBBF24';
const YELLOW_SOFT = '#FEF3C7';
const TEXT_DARK = '#0F172A';
const TEXT_MUTED = '#64748B';

const regionData = [
  { name: 'JATIM BNT', green: 12, anomali: 20, greenPct: 38, anomaliPct: 63 },
  { name: 'SUMBAGUT', green: 9, anomali: 12, greenPct: 43, anomaliPct: 57 },
  { name: 'SUMBAGSEL', green: 8, anomali: 13, greenPct: 38, anomaliPct: 62 },
  { name: 'JATARA', green: 7, anomali: 8, greenPct: 47, anomaliPct: 53 },
  { name: 'JATSEL', green: 6, anomali: 11, greenPct: 35, anomaliPct: 65 },
  { name: 'JABODEBEK', green: 6, anomali: 15, greenPct: 29, anomaliPct: 71 },
  { name: 'KALIMANTAN', green: 5, anomali: 9, greenPct: 38, anomaliPct: 62 },
  { name: 'SULAWESI', green: 4, anomali: 14, greenPct: 22, anomaliPct: 78 },
  { name: 'JABAR', green: 4, anomali: 11, greenPct: 27, anomaliPct: 73 },
  { name: 'BANTEN', green: 4, anomali: 11, greenPct: 27, anomaliPct: 73 },
];

const proporsiSorted = [...regionData].sort((a, b) => b.greenPct - a.greenPct);

// Partikel halus melayang di background
const floatingDots = [
  { x: 140, y: 220, size: 10, color: NAVY, speed: 55, amp: 18 },
  { x: 480, y: 880, size: 14, color: GREEN_BRIGHT, speed: 70, amp: 22 },
  { x: 960, y: 120, size: 8, color: YELLOW, speed: 60, amp: 15 },
  { x: 1480, y: 190, size: 12, color: NAVY_MID, speed: 65, amp: 20 },
  { x: 1760, y: 680, size: 16, color: GREEN, speed: 75, amp: 24 },
  { x: 1220, y: 940, size: 10, color: YELLOW_BRIGHT, speed: 50, amp: 16 },
  { x: 260, y: 640, size: 9, color: NAVY_MID, speed: 68, amp: 18 },
];

// === BACKGROUND LIGHT BERLAPIS (ANTI POLOS) ===
const RichLightBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const drift1X = Math.sin(frame / 75) * 45;
  const drift1Y = Math.cos(frame / 90) * 35;
  const drift2X = Math.cos(frame / 65) * 55;
  const drift2Y = Math.sin(frame / 80) * 40;
  const ringRot = frame * 0.14;
  const beamShift = Math.sin(frame / 110) * 60;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #EEF4FC 0%, #F8FAFC 45%, #E6EFFB 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Strip warna tipis di paling atas */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 8,
          background: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY_MID} 45%, ${GREEN_BRIGHT} 78%, ${YELLOW_BRIGHT} 100%)`,
          zIndex: 40,
        }}
      />

      {/* Pola titik halus */}
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(15, 54, 115, 0.12) 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px',
          opacity: 0.65,
        }}
      />

      {/* Blob biru kanan atas */}
      <div
        style={{
          position: 'absolute',
          top: -220 + drift1Y,
          right: -180 + drift1X,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(29, 78, 216, 0.15) 0%, rgba(29, 78, 216, 0) 68%)',
        }}
      />

      {/* Blob hijau kiri bawah */}
      <div
        style={{
          position: 'absolute',
          bottom: -240 + drift2Y,
          left: -160 + drift2X,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.15) 0%, rgba(34, 197, 94, 0) 68%)',
        }}
      />

      {/* Blob kuning lembut tengah bawah */}
      <div
        style={{
          position: 'absolute',
          bottom: -180,
          right: 260 + drift1X * 0.5,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, rgba(245, 158, 11, 0) 70%)',
        }}
      />

      {/* Aksen pita cahaya diagonal halus */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          left: 240 + beamShift,
          width: 260,
          height: 1400,
          transform: 'rotate(22deg)',
          background:
            'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))',
          pointerEvents: 'none',
        }}
      />

      {/* Aksen garis diagonal geometris kanan */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          right: -90,
          width: 340,
          height: 900,
          transform: 'rotate(14deg)',
          borderLeft: '2px solid rgba(15, 54, 115, 0.06)',
          background: 'linear-gradient(180deg, rgba(15, 54, 115, 0.03), transparent)',
        }}
      />

      {/* Cincin dekoratif berputar pelan di pojok kiri atas */}
      <svg
        width={420}
        height={420}
        viewBox="0 0 420 420"
        style={{
          position: 'absolute',
          top: -160,
          left: -160,
          transform: `rotate(${ringRot}deg)`,
          opacity: 0.2,
        }}
      >
        <circle
          cx={210}
          cy={210}
          r={180}
          fill="none"
          stroke={NAVY}
          strokeWidth={2}
          strokeDasharray="16 14"
        />
        <circle cx={210} cy={210} r={140} fill="none" stroke={GREEN} strokeWidth={1.5} />
      </svg>

      {/* Partikel lembut bergerak */}
      {floatingDots.map((d, i) => {
        const dy = Math.sin(frame / d.speed + i) * d.amp;
        const dx = Math.cos(frame / (d.speed + 12) + i) * (d.amp * 0.6);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: d.x + dx,
              top: d.y + dy,
              width: d.size,
              height: d.size,
              borderRadius: '50%',
              backgroundColor: d.color,
              opacity: 0.16,
            }}
          />
        );
      })}

      {/* Watermark teks halus di belakang */}
      <div
        style={{
          position: 'absolute',
          bottom: 20,
          right: 52,
          fontSize: 112,
          fontWeight: 900,
          color: 'rgba(15, 54, 115, 0.04)',
          letterSpacing: 6,
          pointerEvents: 'none',
          fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
        }}
      >
        2025
      </div>
    </AbsoluteFill>
  );
};

const GlobalProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: 8,
        backgroundColor: 'rgba(15, 54, 115, 0.1)',
        zIndex: 50,
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${pct}%`,
          background: `linear-gradient(90deg, ${NAVY}, ${GREEN_BRIGHT}, ${YELLOW_BRIGHT})`,
        }}
      />
    </div>
  );
};

const SceneWrapper: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], {
    extrapolateLeft: 'clamp',
  });
  const slideIn = interpolate(frame, [0, 18], [22, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${slideIn}px)`,
        padding: '38px 58px 30px',
        fontFamily: 'Inter, Segoe UI, Arial, sans-serif',
        color: TEXT_DARK,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Header: React.FC<{ tag: string; title: string; step: string }> = ({
  tag,
  title,
  step,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineScale = spring({ frame: frame - 4, fps, config: { damping: 18 } });

  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              padding: '10px 20px',
              borderRadius: 16,
              boxShadow: '0 10px 28px rgba(15, 54, 115, 0.10)',
              border: '1px solid rgba(15, 54, 115, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 66,
            }}
          >
            <Img
              src={staticFile('logo-wom.png')}
              style={{ height: 46, objectFit: 'contain' }}
            />
          </div>

          <div style={{ height: 48, width: 2, backgroundColor: 'rgba(15,54,115,0.18)' }} />

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  backgroundColor: NAVY_SOFT,
                  color: NAVY,
                  padding: '3px 10px',
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 1.2,
                }}
              >
                {step}
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: NAVY_MID,
                  letterSpacing: 1.6,
                  textTransform: 'uppercase',
                }}
              >
                RISK RATING OPERATION • {tag}
              </span>
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: TEXT_DARK,
                marginTop: 4,
                letterSpacing: -0.5,
              }}
            >
              {title}
            </div>
          </div>
        </div>

        <div
          style={{
            background: `linear-gradient(135deg, ${NAVY}, #1E40AF)`,
            color: '#FFFFFF',
            padding: '12px 26px',
            borderRadius: 999,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 0.8,
            boxShadow: '0 10px 24px rgba(15, 54, 115, 0.24)',
          }}
        >
          JAN – DES 2025
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          height: 3,
          width: `${lineScale * 100}%`,
          borderRadius: 4,
          background: `linear-gradient(90deg, ${NAVY}, ${GREEN_BRIGHT}, ${YELLOW_BRIGHT}, rgba(15,54,115,0.05))`,
        }}
      />
    </div>
  );
};

const Legend: React.FC = () => (
  <div style={{ display: 'flex', gap: 28, fontSize: 19, fontWeight: 700, color: TEXT_DARK }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: 5,
          background: `linear-gradient(180deg, ${GREEN_BRIGHT}, ${GREEN})`,
          boxShadow: '0 2px 6px rgba(22, 163, 74, 0.35)',
        }}
      />
      <span>Always Green</span>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: 18,
          height: 18,
          borderRadius: 5,
          background: `linear-gradient(180deg, ${YELLOW_BRIGHT}, ${YELLOW})`,
          boxShadow: '0 2px 6px rgba(245, 158, 11, 0.35)',
        }}
      />
      <span>Terdapat Anomali</span>
    </div>
  </div>
);

// === SCENE 1: WAFFLE GRID 189 CABANG (19 detik / 570 frame) ===
const Scene1Overview: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalCabang = 189;
  const greenCabang = 65;
  const cols = 21; // 21 x 9 = 189 pas!

  const totalCount = Math.round(
    interpolate(frame, [10, 65], [0, 189], { extrapolateRight: 'clamp' })
  );
  const greenCount = Math.round(
    interpolate(frame, [160, 270], [0, 65], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const anomaliCount = Math.round(
    interpolate(frame, [350, 470], [0, 124], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isGreenFocus = frame >= 160 && frame < 350;
  const isAnomaliFocus = frame >= 350;

  return (
    <SceneWrapper duration={570}>
      <Audio src={staticFile('scene1.wav')} />
      <Header step="01 / 02" tag="RINGKASAN NASIONAL" title="Pencapaian Cabang Always Green" />

      <div style={{ display: 'flex', flex: 1, gap: 36, alignItems: 'stretch' }}>
        {/* PANEL KIRI: WAFFLE GRID 189 CABANG */}
        <div
          style={{
            flex: 1.38,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(15, 54, 115, 0.12)',
            borderRadius: 28,
            padding: '34px 40px 30px',
            boxShadow: '0 24px 55px rgba(15, 54, 115, 0.10)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: TEXT_MUTED, letterSpacing: 1.2 }}>
                PETA VISUAL 1 KOTAK = 1 CABANG
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, color: NAVY, marginTop: 4 }}>
                {totalCount} Cabang Nasional
              </div>
            </div>
            <div
              style={{
                backgroundColor: isGreenFocus ? GREEN_SOFT : isAnomaliFocus ? YELLOW_SOFT : NAVY_SOFT,
                color: isGreenFocus ? GREEN : isAnomaliFocus ? '#B45309' : NAVY,
                padding: '8px 20px',
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              {isGreenFocus
                ? '65 Cabang Always Green (35%)'
                : isAnomaliFocus
                ? '124 Cabang Terdapat Anomali (65%)'
                : 'Total Keseluruhan 2025'}
            </div>
          </div>

          {/* GRID 21 x 9 = 189 KOTAK */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: 10,
              margin: '20px 0',
              padding: '24px',
              backgroundColor: '#F8FAFC',
              borderRadius: 22,
              border: '1px solid #E2E8F0',
            }}
          >
            {Array.from({ length: totalCabang }).map((_, idx) => {
              const row = Math.floor(idx / cols);
              const col = idx % cols;
              const appearDelay = 8 + (col + row) * 1.4;
              const appear = spring({
                frame: frame - appearDelay,
                fps,
                config: { damping: 16 },
              });

              const isGreenTile = idx < greenCabang;

              const greenTurnFrame = 160 + idx * 1.5;
              const yellowTurnFrame = 350 + (idx - greenCabang) * 0.9;

              let bgColor = '#CBD5E1';
              let shadow = 'none';
              let pop = 1;

              if (isGreenTile && frame >= greenTurnFrame) {
                bgColor = GREEN_BRIGHT;
                shadow = isGreenFocus ? '0 0 12px rgba(34, 197, 94, 0.55)' : 'none';
                pop = interpolate(frame, [greenTurnFrame, greenTurnFrame + 8], [1.22, 1], {
                  extrapolateRight: 'clamp',
                });
              } else if (!isGreenTile && frame >= yellowTurnFrame) {
                bgColor = YELLOW_BRIGHT;
                shadow = isAnomaliFocus ? '0 0 12px rgba(251, 191, 36, 0.5)' : 'none';
                pop = interpolate(frame, [yellowTurnFrame, yellowTurnFrame + 8], [1.22, 1], {
                  extrapolateRight: 'clamp',
                });
              }

              return (
                <div
                  key={idx}
                  style={{
                    aspectRatio: '1 / 1',
                    borderRadius: 7,
                    backgroundColor: bgColor,
                    transform: `scale(${appear * pop})`,
                    opacity:
                      isAnomaliFocus && isGreenTile ? 0.45 : isGreenFocus && !isGreenTile ? 0.55 : 1,
                    boxShadow: shadow,
                  }}
                />
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Legend />
            <div style={{ fontSize: 16, fontWeight: 700, color: TEXT_MUTED }}>
              Grid 21 × 9 • Periode Jan – Des 2025
            </div>
          </div>
        </div>

        {/* PANEL KANAN: 2 KARTU KPI BESAR */}
        <div
          style={{
            flex: 0.72,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            justifyContent: 'center',
          }}
        >
          {/* KARTU ALWAYS GREEN */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              border: `2.5px solid ${isGreenFocus ? GREEN_BRIGHT : 'rgba(15,54,115,0.10)'}`,
              borderLeft: `12px solid ${GREEN}`,
              borderRadius: 26,
              padding: '40px 38px',
              transform: `scale(${isGreenFocus ? 1.04 : 1})`,
              boxShadow: isGreenFocus
                ? '0 24px 50px rgba(22, 163, 74, 0.22)'
                : '0 16px 36px rgba(15, 54, 115, 0.08)',
              opacity: isAnomaliFocus ? 0.55 : 1,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 19, fontWeight: 800, color: GREEN, letterSpacing: 1 }}>
                ALWAYS GREEN
              </span>
              <span
                style={{
                  backgroundColor: GREEN_SOFT,
                  color: GREEN,
                  padding: '6px 18px',
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                35%
              </span>
            </div>
            <div style={{ fontSize: 82, fontWeight: 900, color: TEXT_DARK, margin: '8px 0' }}>
              {frame < 160 ? '65' : greenCount}{' '}
              <span style={{ fontSize: 26, color: TEXT_MUTED, fontWeight: 700 }}>cabang</span>
            </div>
            <div style={{ fontSize: 19, color: TEXT_MUTED, lineHeight: 1.45 }}>
              Konsisten tanpa anomali operasional sepanjang tahun 2025.
            </div>
          </div>

          {/* KARTU TERDAPAT ANOMALI */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              border: `2.5px solid ${isAnomaliFocus ? YELLOW_BRIGHT : 'rgba(15,54,115,0.10)'}`,
              borderLeft: `12px solid ${YELLOW}`,
              borderRadius: 26,
              padding: '40px 38px',
              transform: `scale(${isAnomaliFocus ? 1.04 : 1})`,
              boxShadow: isAnomaliFocus
                ? '0 24px 50px rgba(245, 158, 11, 0.24)'
                : '0 16px 36px rgba(15, 54, 115, 0.08)',
              opacity: isGreenFocus ? 0.55 : 1,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 19, fontWeight: 800, color: '#B45309', letterSpacing: 1 }}>
                TERDAPAT ANOMALI
              </span>
              <span
                style={{
                  backgroundColor: YELLOW_SOFT,
                  color: '#B45309',
                  padding: '6px 18px',
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 900,
                }}
              >
                65%
              </span>
            </div>
            <div style={{ fontSize: 82, fontWeight: 900, color: TEXT_DARK, margin: '8px 0' }}>
              {frame < 350 ? '124' : anomaliCount}{' '}
              <span style={{ fontSize: 26, color: TEXT_MUTED, fontWeight: 700 }}>cabang</span>
            </div>
            <div style={{ fontSize: 19, color: TEXT_MUTED, lineHeight: 1.45 }}>
              Masih mencatat anomali dan menjadi ruang utama perbaikan.
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

// === SCENE 2 (OPSI B): DUA KOLOM BERDAMPINGAN — JUMLAH & PROPORSI (38 detik / 1140 frame) ===
const Scene2Gabungan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing sorotan disesuaikan ke 38 detik (1140 frame)
  const isLeftSectionActive = frame < 580;   // detik 0 – 19,3 (Jumlah Cabang)
  const isRightSectionActive = frame >= 580; // detik 19,3 – 38 (Proporsi %)

  const isTopCountFocus = frame >= 80 && frame < 340;   // JATIM BNT 12
  const isLowCountFocus = frame >= 340 && frame < 580;  // SULAWESI, JABAR, BANTEN 4

  const isTopPctFocus = frame >= 650 && frame < 910;    // JATARA 47%
  const isLowPctFocus = frame >= 910;                   // SULAWESI 22%

  const maxGreen = 12;
  const maxPct = 50;

  return (
    <SceneWrapper duration={1140}>
      <Audio src={staticFile('scene2.wav')} />
      <Header
        step="02 / 02"
        tag="JUMLAH & PROPORSI"
        title="Always Green by Region: Jumlah vs Proporsi"
      />

      <div style={{ display: 'flex', flex: 1, gap: 28, alignItems: 'stretch' }}>
        {/* KOLOM KIRI: JUMLAH CABANG */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(12px)',
            border: `2px solid ${isLeftSectionActive ? NAVY_MID : 'rgba(15, 54, 115, 0.10)'}`,
            borderRadius: 26,
            padding: '26px 32px',
            boxShadow: isLeftSectionActive
              ? '0 22px 50px rgba(15, 54, 115, 0.12)'
              : '0 10px 26px rgba(15, 54, 115, 0.05)',
            opacity: isRightSectionActive ? 0.35 : 1,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              paddingBottom: 12,
              borderBottom: '2px solid #E2E8F0',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: NAVY }}>JUMLAH CABANG</div>
            <div
              style={{
                backgroundColor: isTopCountFocus
                  ? GREEN_SOFT
                  : isLowCountFocus
                  ? YELLOW_SOFT
                  : NAVY_SOFT,
                color: isTopCountFocus ? GREEN : isLowCountFocus ? '#B45309' : NAVY,
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              {isTopCountFocus
                ? 'TERTINGGI: JATIM BNT (12)'
                : isLowCountFocus
                ? 'TERENDAH: 3 REGION (4)'
                : '10 Region'}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            {regionData.map((r, i) => {
              const p = spring({ frame: frame - i * 3, fps, config: { damping: 18 } });
              const isTop = isTopCountFocus && r.name === 'JATIM BNT';
              const isBot =
                isLowCountFocus && ['SULAWESI', 'JABAR', 'BANTEN'].includes(r.name);
              const isDim = (isTopCountFocus || isLowCountFocus) && !isTop && !isBot;
              const barW = (r.green / maxGreen) * 100 * p;

              return (
                <div
                  key={r.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    opacity: isDim ? 0.25 : 1,
                    transform: `scale(${isTop || isBot ? 1.02 : 1})`,
                    transformOrigin: 'left center',
                  }}
                >
                  <div
                    style={{
                      width: 145,
                      fontSize: 17,
                      fontWeight: isTop || isBot ? 900 : 700,
                      color: isTop ? GREEN : isBot ? '#B45309' : TEXT_DARK,
                    }}
                  >
                    {r.name}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 30,
                      backgroundColor: '#F1F5F9',
                      borderRadius: 8,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${barW}%`,
                        height: '100%',
                        borderRadius: 8,
                        background: isBot
                          ? `linear-gradient(90deg, ${YELLOW_BRIGHT}, ${YELLOW})`
                          : `linear-gradient(90deg, ${GREEN_BRIGHT}, ${GREEN})`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      width: 44,
                      fontSize: 20,
                      fontWeight: 900,
                      color: isTop ? GREEN : isBot ? '#B45309' : TEXT_DARK,
                      textAlign: 'right',
                    }}
                  >
                    {r.green}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* KOLOM KANAN: PROPORSI (%) */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            backdropFilter: 'blur(12px)',
            border: `2px solid ${isRightSectionActive ? GREEN_BRIGHT : 'rgba(15, 54, 115, 0.10)'}`,
            borderRadius: 26,
            padding: '26px 32px',
            boxShadow: isRightSectionActive
              ? '0 22px 50px rgba(22, 163, 74, 0.16)'
              : '0 10px 26px rgba(15, 54, 115, 0.05)',
            opacity: isLeftSectionActive ? 0.35 : 1,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              paddingBottom: 12,
              borderBottom: '2px solid #E2E8F0',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 900, color: NAVY }}>PROPORSI (%)</div>
            <div
              style={{
                backgroundColor: isTopPctFocus
                  ? GREEN_SOFT
                  : isLowPctFocus
                  ? YELLOW_SOFT
                  : NAVY_SOFT,
                color: isTopPctFocus ? GREEN : isLowPctFocus ? '#B45309' : NAVY,
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 800,
              }}
            >
              {isTopPctFocus
                ? 'TERBAIK: JATARA (47%)'
                : isLowPctFocus
                ? 'TERENDAH: SULAWESI (22%)'
                : 'Rasio per Wilayah'}
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            {proporsiSorted.map((r, i) => {
              const p = spring({ frame: frame - i * 3, fps, config: { damping: 18 } });
              const isTop = isTopPctFocus && r.name === 'JATARA';
              const isBot = isLowPctFocus && r.name === 'SULAWESI';
              const isDim = (isTopPctFocus || isLowPctFocus) && !isTop && !isBot;
              const barW = (r.greenPct / maxPct) * 100 * p;

              return (
                <div
                  key={r.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    opacity: isDim ? 0.25 : 1,
                    transform: `scale(${isTop || isBot ? 1.02 : 1})`,
                    transformOrigin: 'left center',
                  }}
                >
                  <div
                    style={{
                      width: 145,
                      fontSize: 17,
                      fontWeight: isTop || isBot ? 900 : 700,
                      color: isTop ? GREEN : isBot ? '#B45309' : TEXT_DARK,
                    }}
                  >
                    {r.name}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 30,
                      backgroundColor: '#F1F5F9',
                      borderRadius: 8,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${barW}%`,
                        height: '100%',
                        borderRadius: 8,
                        background: isBot
                          ? `linear-gradient(90deg, ${YELLOW_BRIGHT}, ${YELLOW})`
                          : `linear-gradient(90deg, ${GREEN_BRIGHT}, ${GREEN})`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      width: 60,
                      fontSize: 20,
                      fontWeight: 900,
                      color: isTop ? GREEN : isBot ? '#B45309' : TEXT_DARK,
                      textAlign: 'right',
                    }}
                  >
                    {r.greenPct}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

// === SUSUNAN VIDEO UTAMA (TOTAL 57 DETIK / 1710 FRAME) ===
export const RiskRatingVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <RichLightBackground />

      <Sequence from={0} durationInFrames={570}>
        <Scene1Overview />
      </Sequence>
      <Sequence from={570} durationInFrames={1140}>
        <Scene2Gabungan />
      </Sequence>

      <GlobalProgressBar />
    </AbsoluteFill>
  );
};