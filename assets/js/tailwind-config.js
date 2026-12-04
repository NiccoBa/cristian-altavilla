if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
          sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        },
        colors: {
          navy: { DEFAULT: '#0F2537', 800: '#16324A', 700: '#1F4260' },
          celeste: { DEFAULT: '#6FA8D6', deep: '#3B7AB0', soft: '#BFDCF0', mist: '#EAF4FB' },
          bronze: { DEFAULT: '#B48A4E', soft: '#E9DCC6' },
          alabaster: '#F6F7F9',
          line: '#E2E8F0',
          ink: { DEFAULT: '#1E293B', soft: '#475569', muted: '#64748B' },
        },
      },
    },
  };
}
