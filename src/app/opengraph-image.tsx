import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#FFFDF5',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px',
          border: '16px solid #121212',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              backgroundColor: '#FBFF48',
              border: '4px solid #121212',
              padding: '10px 24px',
              fontSize: 28,
              fontWeight: 900,
              boxShadow: '6px 6px 0 #121212',
            }}
          >
            {`${profile.brandName.toUpperCase()}.DEV`}
          </div>
          <div
            style={{
              display: 'flex',
              backgroundColor: '#33FF57',
              border: '4px solid #121212',
              padding: '10px 20px',
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            ● OPEN FOR INTERNSHIPS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 900, lineHeight: 0.95, color: '#121212' }}>
            SUDHANVA KULKARNI
          </div>
          <div style={{ display: 'flex', fontSize: 38, fontWeight: 700, color: '#3B82F6' }}>
            FULL STACK DEVELOPER · TYPESCRIPT · REACT · NEXT.JS · NODE.JS
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '4px solid #121212',
            paddingTop: 24,
            fontSize: 24,
            fontWeight: 700,
            color: '#121212',
          }}
        >
          <span>SpecProbe · SaveState · Get-It</span>
          <span>HackTU 7.0 (MLH) Finalist</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
