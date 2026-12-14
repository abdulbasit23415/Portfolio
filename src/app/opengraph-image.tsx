import { ImageResponse } from 'next/og'

export const alt = 'Abdul Basit — AI Implementation & Automation Specialist'
export const size = { width: 1200, height: 630 }

export default function SocialPreview() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 80, background: '#08090B', color: '#F4F4F5' }}>
      <span style={{ fontSize: 32, color: '#34D399' }}>Abdul Basit / Portfolio</span>
      <span style={{ fontSize: 78, maxWidth: 980 }}>AI Implementation &amp; Automation Specialist</span>
      <span style={{ fontSize: 28 }}>AI workflows · API integrations · Business automation</span>
    </div>, size)
}
