// Hize Art Design System — Tailwind CDN config (matches Vercel build)
tailwind.config = {
  theme: {
    extend: {
      colors: {
        surface:   '#F9F9F7',
        primary:   '#000000',
        accent:    '#E24A3B',
        muted:     '#4a4a4a',
        border:    '#e0e0e0',
        'on-primary': '#ffffff',
      },
      fontFamily: {
        sans:  ['Hanken Grotesk', 'sans-serif'],
        serif: ['EB Garamond', 'serif'],
      },
      fontSize: {
        'display':  ['clamp(48px,9vw,120px)', { lineHeight: '1.0', letterSpacing: '-0.04em', fontWeight: '800' }],
        'h1':       ['clamp(32px,5vw,64px)',  { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'h2':       ['clamp(24px,3.5vw,40px)',{ lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'h3':       ['clamp(18px,2.5vw,28px)',{ lineHeight: '1.3', fontWeight: '600' }],
        'label':    ['11px',                  { lineHeight: '1',   letterSpacing: '0.12em',  fontWeight: '700' }],
        'body-lg':  ['20px',                  { lineHeight: '1.7', fontWeight: '400' }],
        'body':     ['16px',                  { lineHeight: '1.7', fontWeight: '400' }],
      },
      spacing: {
        'page': '80px',
        'page-sm': '20px',
        'section': '120px',
        'section-sm': '60px',
      }
    }
  }
}
