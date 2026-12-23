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
const BLUE_BAR = '#0F4C81';
const BLUE_BAR_LIGHT = '#1E6BB8';
const RED = '#DC2626';
const RED_BRIGHT = '#EF4444';
const RED_SOFT = '#FEE2E2';
const GREEN = '#16A34A';
const GREEN_BRIGHT = '#22C55E';
const GREEN_SOFT = '#DCFCE7';
const YELLOW = '#F59E0B';
const YELLOW_BRIGHT = '#FBBF24';
const YELLOW_SOFT = '#FEF3C7';
const TEXT_DARK = '#0F172A';
const TEXT_MUTED = '#64748B';

// Chart 1: Total Anomali Per Region (Operation vs Non Operation)
const anomaliProporsiData = [
  { name: 'KALIMANTAN', opPct: 46, nonOpPct: 54 },
  { name: 'SUMBAGUT', opPct: 42, nonOpPct: 58 },
  { name: 'SUMBAGSEL', opPct: 36, nonOpPct: 64 },
  { name: 'JATARA', opPct: 35, nonOpPct: 65 },
  { name: 'JABODEBEK', opPct: 29, nonOpPct: 71 },
  { name: 'JABAR', opPct: 25, nonOpPct: 75 },
  { name: 'SULAWESI', opPct: 24, nonOpPct: 76 },
  { name: 'BANTEN', opPct: 24, nonOpPct: 76 },
  { name: 'JATIM', opPct: 20, nonOpPct: 80 },
  { name: 'JATSEL', opPct: 17, nonOpPct: 83 },
];

// Chart 2: Total Anomali Per Region - Operation (Low / Med / High Risk)
const riskLevelData = [
  { name: 'JATIM', total: 33, high: 30, med: 0, low: 3 },
  { name: 'JABAR', total: 26, high: 20, med: 2, low: 4 },
  { name: 'SUMBAGSEL', total: 26, high: 14, med: 2, low: 10 },
  { name: 'SUMBAGUT', total: 25, high: 16, med: 3, low: 6 },
  { name: 'SULAWESI', total: 23, high: 11, med: 1, low: 11 },
  { name: 'JABODEBEK', total: 21, high: 16, med: 0, low: 5 },
  { name: 'JATARA', total: 17, high: 12, med: 0, low: 5 },
  { name: 'BANTEN', total: 16, high: 9, med: 0, low: 7 },
  { name: 'JATSEL', total: 14, high: 10, med: 0, low: 4 },
  { name: 'KALIMANTAN', total: 12, high: 3, med: 1, low: 8 },
];

// Chart 3: Top 5 Anomali Transaksi Operation
const top5Data = [
  { rank: 1, count: 84, label: 'Proses Additional Service', bg: '#CCFBF1', border: '#14B8A6', badge: '#0D9488' },
  { rank: 2, count: 24, label: 'Go Live Pending Disbursement', bg: '#FEF3C7', border: '#F59E0B', badge: '#D97706' },
  { rank: 3, count: 17, label: 'Salah Input Penerimaan Dana', bg: '#DBEAFE', border: '#3B82F6', badge: '#2563EB' },
  { rank: 4, count: 17, label: 'Kesalahan Verifikasi Input Rekening Pencairan', bg: '#FCE7F3', border: '#EC4899', badge: '#DB2777' },
  { rank: 5, count: 13, label: 'Salah Proses Pengeluaran Dana', bg: '#ECFCCB', border: '#84CC16', badge: '#65A30D' },
];

// === KOMPONEN PENDUKUNG ===
const RichLightBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const drift1X = Math.sin(frame / 75) * 45;
  const drift1Y = Math.cos(frame / 90) * 35;
  const drift2X = Math.cos(frame / 65) * 55;
  const drift2Y = Math.sin(frame / 80) * 40;
  const ringRot = frame * 0.12;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #F0F5FD 0%, #F8FAFC 45%, #E8F0FA 100%)',
        overflow: 'hidden',
      }}
    >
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
      <AbsoluteFill
        style={{
          backgroundImage: 'radial-gradient(rgba(15, 54, 115, 0.11) 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px',
          opacity: 0.65,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: -220 + drift1Y,
          right: -180 + drift1X,
          width: 780,
          height: 780,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(29, 78, 216, 0.14) 0%, rgba(29, 78, 216, 0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -240 + drift2Y,
          left: -160 + drift2X,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(239, 68, 68, 0.09) 0%, rgba(239, 68, 68, 0) 68%)',
        }}
      />
      <svg
        width={420}
        height={420}
        viewBox="0 0 420 420"
        style={{
          position: 'absolute',
          top: -160,
          left: -160,
          transform: `rotate(${ringRot}deg)`,
          opacity: 0.18,
        }}
      >
        <circle cx={210} cy={210} r={180} fill="none" stroke={NAVY} strokeWidth={2} strokeDasharray="16 14" />
        <circle cx={210} cy={210} r={140} fill="none" stroke={RED} strokeWidth={1.5} />
      </svg>
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          right: 52,
          fontSize: 110,
          fontWeight: 900,
          color: 'rgba(15, 54, 115, 0.035)',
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
        padding: '44px 64px 36px',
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
    <div style={{ marginBottom: 26 }}>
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
              height: 68,
            }}
          >
            <Img src={staticFile('logo-wom.png')} style={{ height: 46, objectFit: 'contain' }} />
          </div>
          <div style={{ height: 50, width: 2, backgroundColor: 'rgba(15,54,115,0.18)' }} />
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
            <div style={{ fontSize: 40, fontWeight: 900, color: TEXT_DARK, marginTop: 4, letterSpacing: -0.5 }}>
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
          marginTop: 16,
          height: 3,
          width: `${lineScale * 100}%`,
          borderRadius: 4,
          background: `linear-gradient(90deg, ${NAVY}, ${RED_BRIGHT}, ${YELLOW_BRIGHT}, rgba(15,54,115,0.05))`,
        }}
      />
    </div>
  );
};

// === SCENE 4: TOTAL ANOMALI PER REGION (OP vs NON OP) — 21 detik / 630 frame ===
export const Scene4AnomaliProporsi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTopFocus = frame >= 180 && frame < 390; // KALIMANTAN 46%
  const isLowFocus = frame >= 390; // JATSEL 17%

  const caption = isTopFocus
    ? 'TERTINGGI: KALIMANTAN — 46% anomali berasal dari Operation'
    : isLowFocus
    ? 'TERENDAH: JATSEL — hanya 17% anomali berasal dari Operation'
    : 'Perbandingan proporsi anomali Operation vs Non Operation di 10 region';

  const pctLevels = [100, 75, 50, 25, 0];

  return (
    <SceneWrapper duration={630}>
      <Audio src={staticFile('scene4.wav')} />
      <Header step="04 / 06" tag="ALL ANOMALI" title="Total Anomali Per Region (Op vs Non-Op)" />

      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(15, 54, 115, 0.12)',
          borderRadius: 28,
          padding: '28px 40px 24px',
          boxShadow: '0 24px 55px rgba(15, 54, 115, 0.10)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 28, fontSize: 18, fontWeight: 700, color: TEXT_DARK }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 16, height: 16, borderRadius: 5, background: `linear-gradient(180deg, ${RED_BRIGHT}, ${RED})` }} />
              <span>Operation</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 16, height: 16, borderRadius: 5, background: `linear-gradient(180deg, ${BLUE_BAR_LIGHT}, ${BLUE_BAR})` }} />
              <span>Non Operation</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: isTopFocus ? RED_SOFT : isLowFocus ? GREEN_SOFT : NAVY_SOFT,
              color: isTopFocus ? RED : isLowFocus ? GREEN : NAVY,
              border: `1px solid ${isTopFocus ? RED_BRIGHT : isLowFocus ? GREEN_BRIGHT : 'rgba(15,54,115,0.18)'}`,
              padding: '8px 20px',
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            {caption}
          </div>
        </div>

        <div style={{ position: 'relative', flex: 1, marginLeft: 52 }}>
          {pctLevels.map((val) => {
            const bottomPx = (val / 100) * 440;
            return (
              <div
                key={val}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: bottomPx + 42,
                  borderBottom: val === 0 ? '2px solid #94A3B8' : '1px dashed #CBD5E1',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <span style={{ position: 'absolute', left: -50, fontSize: 14, fontWeight: 700, color: TEXT_MUTED, width: 42, textAlign: 'right' }}>
                  {val}%
                </span>
              </div>
            );
          })}

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            {anomaliProporsiData.map((r, i) => {
              const p = spring({ frame: frame - i * 3, fps, config: { damping: 16 } });
              const isHighlighted =
                (isTopFocus && r.name === 'KALIMANTAN') || (isLowFocus && r.name === 'JATSEL');
              const isDimmed = (isTopFocus || isLowFocus) && !isHighlighted;
              const pulse = isHighlighted ? 1 + Math.sin(frame / 8) * 0.025 : 1;

              const totalH = 440 * p;
              const opH = (totalH * r.opPct) / 100;
              const nonOpH = totalH - opH;

              return (
                <div
                  key={r.name}
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    opacity: isDimmed ? 0.25 : 1,
                    transform: `scale(${pulse})`,
                    transformOrigin: 'bottom center',
                  }}
                >
                  <div style={{ height: 28, marginBottom: 4, display: 'flex', alignItems: 'center' }}>
                    {isHighlighted && (
                      <span
                        style={{
                          backgroundColor: r.name === 'KALIMANTAN' ? RED : GREEN,
                          color: '#FFFFFF',
                          fontSize: 12,
                          fontWeight: 900,
                          padding: '3px 10px',
                          borderRadius: 999,
                          letterSpacing: 0.8,
                        }}
                      >
                        {r.name === 'KALIMANTAN' ? 'TERTINGGI' : 'TERENDAH'}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      width: '80%',
                      height: 440,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      borderRadius: '12px 12px 0 0',
                      overflow: 'hidden',
                      boxShadow: isHighlighted
                        ? r.name === 'KALIMANTAN'
                          ? '0 0 26px rgba(239, 68, 68, 0.45)'
                          : '0 0 26px rgba(34, 197, 94, 0.45)'
                        : 'none',
                    }}
                  >
                    <div
                      style={{
                        height: opH,
                        background: `linear-gradient(180deg, ${RED_BRIGHT}, ${RED})`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 19,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      {p > 0.45 ? `${r.opPct}%` : ''}
                    </div>
                    <div
                      style={{
                        height: nonOpH,
                        background: `linear-gradient(180deg, ${BLUE_BAR_LIGHT}, ${BLUE_BAR})`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 19,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      {p > 0.45 ? `${r.nonOpPct}%` : ''}
                    </div>
                  </div>

                  <div
                    style={{
                      height: 42,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 14,
                      fontWeight: isHighlighted ? 900 : 700,
                      color: isHighlighted ? NAVY : TEXT_DARK,
                      textAlign: 'center',
                    }}
                  >
                    {r.name}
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

// === SCENE 5: LEVEL RISIKO OPERATION PER REGION — 20 detik / 600 frame ===
export const Scene5RiskLevel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTopFocus = frame >= 150 && frame < 360; // JATIM (33)
  const isLowFocus = frame >= 360; // KALIMANTAN (12)

  const caption = isTopFocus
    ? 'TERBANYAK: JATIM — 33 kasus (30 di antaranya High Risk)'
    : isLowFocus
    ? 'PALING TERKENDALI: KALIMANTAN — hanya 3 High Risk dari 12 kasus'
    : 'Komposisi tingkat risiko (High / Med / Low Risk) anomali Operation per region';

  return (
    <SceneWrapper duration={600}>
      <Audio src={staticFile('scene5.wav')} />
      <Header step="05 / 06" tag="PROFIL RISIKO" title="Total Anomali Per Region - Operation" />

      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(15, 54, 115, 0.12)',
          borderRadius: 28,
          padding: '28px 40px 24px',
          boxShadow: '0 24px 55px rgba(15, 54, 115, 0.10)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 24, fontSize: 18, fontWeight: 700, color: TEXT_DARK }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: 5, backgroundColor: '#F87171' }} />
              <span>High Risk</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: 5, backgroundColor: YELLOW_BRIGHT }} />
              <span>Med Risk</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 16, height: 16, borderRadius: 5, backgroundColor: '#86EFAC' }} />
              <span>Low Risk</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: isTopFocus ? RED_SOFT : isLowFocus ? GREEN_SOFT : NAVY_SOFT,
              color: isTopFocus ? RED : isLowFocus ? GREEN : NAVY,
              border: `1px solid ${isTopFocus ? RED_BRIGHT : isLowFocus ? GREEN_BRIGHT : 'rgba(15,54,115,0.18)'}`,
              padding: '8px 20px',
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            {caption}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            paddingBottom: 8,
            borderBottom: '2px solid #94A3B8',
          }}
        >
          {riskLevelData.map((r, i) => {
            const p = spring({ frame: frame - i * 3, fps, config: { damping: 16 } });
            const isHighlighted =
              (isTopFocus && r.name === 'JATIM') || (isLowFocus && r.name === 'KALIMANTAN');
            const isDimmed = (isTopFocus || isLowFocus) && !isHighlighted;
            const pulse = isHighlighted ? 1 + Math.sin(frame / 8) * 0.025 : 1;

            const totalH = 440 * p;
            const lowH = (totalH * r.low) / r.total;
            const medH = (totalH * r.med) / r.total;
            const highH = totalH - lowH - medH;

            return (
              <div
                key={r.name}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: isDimmed ? 0.25 : 1,
                  transform: `scale(${pulse})`,
                  transformOrigin: 'bottom center',
                }}
              >
                <div style={{ height: 28, marginBottom: 4, display: 'flex', alignItems: 'center' }}>
                  {isHighlighted && (
                    <span
                      style={{
                        backgroundColor: r.name === 'JATIM' ? RED : GREEN,
                        color: '#FFFFFF',
                        fontSize: 12,
                        fontWeight: 900,
                        padding: '3px 10px',
                        borderRadius: 999,
                      }}
                    >
                      {r.name === 'JATIM' ? 'TERBANYAK' : 'TERKENDALI'}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    width: '80%',
                    height: 440,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    borderRadius: '12px 12px 0 0',
                    overflow: 'hidden',
                    boxShadow: isHighlighted
                      ? r.name === 'JATIM'
                        ? '0 0 26px rgba(239, 68, 68, 0.45)'
                        : '0 0 26px rgba(34, 197, 94, 0.45)'
                      : 'none',
                  }}
                >
                  {r.low > 0 && (
                    <div
                      style={{
                        height: lowH,
                        backgroundColor: '#86EFAC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 900,
                        color: '#14532D',
                      }}
                    >
                      {p > 0.45 && r.low >= 3 ? r.low : ''}
                    </div>
                  )}
                  {r.med > 0 && (
                    <div
                      style={{
                        height: medH,
                        backgroundColor: YELLOW_BRIGHT,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 16,
                        fontWeight: 900,
                        color: '#78350F',
                      }}
                    >
                      {p > 0.45 ? r.med : ''}
                    </div>
                  )}
                  {r.high > 0 && (
                    <div
                      style={{
                        height: highH,
                        backgroundColor: '#F87171',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      {p > 0.45 && r.high >= 3 ? r.high : ''}
                    </div>
                  )}
                </div>

                <div style={{ marginTop: 10, fontSize: 14, fontWeight: isHighlighted ? 900 : 700, color: isHighlighted ? NAVY : TEXT_DARK, textAlign: 'center' }}>
                  {r.name} ({r.total})
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneWrapper>
  );
};

// === SCENE 6: TOP 5 ANOMALI TRANSAKSI OPERATION — 24 detik / 720 frame ===
export const Scene6Top5Anomali: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing highlight berurutan sesuai narator
  const activeRank =
    frame >= 90 && frame < 260
      ? 1
      : frame >= 260 && frame < 390
      ? 2
      : frame >= 390 && frame < 510
      ? 3
      : frame >= 510 && frame < 610
      ? 4
      : frame >= 610
      ? 5
      : null;

  return (
    <SceneWrapper duration={720}>
      <Audio src={staticFile('scene6.wav')} />
      <Header step="06 / 06" tag="TOP 5 KASUS" title="Top 5 Anomali Transaksi Operation" />

      <div
        style={{
          flex: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(15, 54, 115, 0.12)',
          borderRadius: 28,
          padding: '40px 56px',
          boxShadow: '0 24px 55px rgba(15, 54, 115, 0.10)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        {top5Data.map((item, idx) => {
          const enter = spring({ frame: frame - idx * 8, fps, config: { damping: 16 } });
          const slideX = interpolate(enter, [0, 1], [-80, 0]);
          const isActive = activeRank === item.rank;
          const isDimmed = activeRank !== null && !isActive;
          const pulse = isActive ? 1 + Math.sin(frame / 8) * 0.018 : 1;

          return (
            <div
              key={item.rank}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                backgroundColor: item.bg,
                border: `2.5px solid ${isActive ? item.badge : item.border}`,
                borderRadius: 22,
                padding: '20px 36px',
                opacity: enter * (isDimmed ? 0.35 : 1),
                transform: `translateX(${slideX}px) scale(${pulse})`,
                boxShadow: isActive ? `0 14px 36px rgba(15, 54, 115, 0.14)` : '0 4px 12px rgba(0,0,0,0.03)',
              }}
            >
              <div
                style={{
                  minWidth: 96,
                  height: 68,
                  borderRadius: 16,
                  backgroundColor: item.badge,
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 36,
                  fontWeight: 900,
                }}
              >
                {item.count}
              </div>

              <div style={{ flex: 1, fontSize: 30, fontWeight: 800, color: TEXT_DARK }}>
                {item.label}
              </div>

              <div
                style={{
                  backgroundColor: 'rgba(255,255,255,0.75)',
                  color: item.badge,
                  padding: '8px 20px',
                  borderRadius: 999,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                #{item.rank}
              </div>
            </div>
          );
        })}
      </div>
    </SceneWrapper>
  );
};

// === KOMPOSISI KHUSUS ANOMALI TRANSAKSI (65 detik / 1950 frame) ===
export const AnomaliVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <RichLightBackground />

      <Sequence from={0} durationInFrames={630}>
        <Scene4AnomaliProporsi />
      </Sequence>
      <Sequence from={630} durationInFrames={600}>
        <Scene5RiskLevel />
      </Sequence>
      <Sequence from={1230} durationInFrames={720}>
        <Scene6Top5Anomali />
      </Sequence>
    </AbsoluteFill>
  );
};