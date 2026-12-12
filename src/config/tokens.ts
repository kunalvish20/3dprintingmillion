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
    borderGoldSubtle: 'rgba(89, 100, 255, 0.28)',
    goldGradient: 'linear-gradient(90deg, #5964FF, #303AF3)',
    goldTextGradient: 'linear-gradient(90deg, #AEB4FF, #5964FF 60%, #303AF3)',
    goldSolid: '#303AF3',
    goldDark: '#2430D8',
    goldBright: '#5964FF',
  },
  layout: {
    containerMaxWidth: '1120px',
    containerPaddingX: '24px',
    sectionPaddingDesktop: '96px',
    sectionPaddingMobile: '64px',
  },
} as const;
