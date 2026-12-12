export const DESIGN_TOKENS = {
  colors: {
    barBg: '#0B0B0C',
    darkRadial:
      'radial-gradient(90% 70% at 50% 0%, #2A2418 0%, #141210 60%, #0B0B0C 100%)',
    creamBg: '#FBF8F1',
    sandBg: '#F4EEDF',
    cardDark: '#141210',
    videoBg: '#1A1814',
    textPrimary: '#1D1B16',
    textSecondary: '#5B564B',
    textBody: '#3A362D',
    textMuted: '#8A8475',
    borderLight: '#ECE8DD',
    borderGoldSubtle: 'rgba(201, 147, 47, 0.28)',
    goldGradient: 'linear-gradient(90deg, #E5B64E, #C9932F)',
    goldTextGradient: 'linear-gradient(90deg, #F6DB90, #E5B64E 60%, #C9932F)',
    goldSolid: '#C9932F',
    goldDark: '#AD7723',
    goldBright: '#E5B64E',
  },
  layout: {
    containerMaxWidth: '1120px',
    containerPaddingX: '24px',
    sectionPaddingDesktop: '96px',
    sectionPaddingMobile: '64px',
  },
} as const;
