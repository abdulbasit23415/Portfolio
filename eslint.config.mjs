import nextVitals from 'eslint-config-next/core-web-vitals'

export default [
  { ignores: ['.next/**', 'claude-seo/**', 'next-env.d.ts'] },
  ...nextVitals,
]
