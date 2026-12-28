import { Box, Typography } from '@mui/material';

export default function IdeologySlide({ title, items }: { title: string; items: string[] }) {
  return (
    <Box component="section" sx={{
        position: 'relative',
        '& > :not(svg)': { position: 'relative', zIndex: 1 },
      boxSizing: 'border-box',
      p: { xs: '20px 18px 22px', sm: '28px 42px 32px' },
      color: '#202722',
      bgcolor: '#faf8f1',
      border: '1px solid #424a43',
      boxShadow: '0 2px 0 #c4bfb2, 0 15px 32px rgba(0, 0, 0, 0.24)',
    }}>
      <svg aria-hidden="true" viewBox="0 0 300 300" style={{ position: 'absolute', left: '50%', top: '54%', transform: 'translate(-50%, -50%)', width: 'min(76%, 400px)', height: 'auto', opacity: 0.20, pointerEvents: 'none', zIndex: 0 }}>
      <g fill="none" stroke="#7b2838">
        <circle cx="150" cy="150" r="138" strokeWidth="3" />
        <circle cx="150" cy="150" r="131" strokeWidth="1" />
        <circle cx="150" cy="150" r="125" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
        <circle cx="150" cy="150" r="104" strokeWidth="1.5" />
        <circle cx="150" cy="150" r="76" strokeWidth="1" />
        <path d="M 150 222 C 119 216 100 194 96 165 M 150 222 C 181 216 200 194 204 165" strokeWidth="2" />
        <path d="M 114 198 Q 103 195 101 184 Q 111 185 114 198 M 123 209 Q 111 208 108 198 Q 118 199 123 209 M 186 198 Q 197 195 199 184 Q 189 185 186 198 M 177 209 Q 189 208 192 198 Q 182 199 177 209" strokeWidth="1.5" />
      </g>
      <text x="150" y="157" fill="#7b2838" fontFamily="Georgia, serif" fontSize="21" fontWeight="700" letterSpacing="1" textAnchor="middle">PRAJAAKEEYA</text>
      </svg>

      <Box sx={{ textAlign: 'center', fontFamily: 'Georgia, "Noto Sans", serif' }}>
        <Typography component="div" sx={{
          fontFamily: 'inherit', fontWeight: 700,
          fontSize: { xs: 12, sm: 15 }, letterSpacing: '.16em', mb: 1,
        }}>PRAJAAKEEYA</Typography>
        <Box aria-hidden="true" sx={{ borderTop: '3px double #343b35', mb: 1.5 }} />
        <Typography component="h1" sx={{
          fontFamily: 'inherit', fontWeight: 700, fontSize: { xs: 21, sm: 28 },
          lineHeight: 1.2, m: 0, mb: 1.5,
        }}>{title}</Typography>
        <Box aria-hidden="true" sx={{
          borderTop: '1px solid #343b35', borderBottom: '1px solid #343b35',
          height: 3, mb: { xs: 2, sm: 2.5 },
        }} />
      </Box>
      <Box component="ol" sx={{
        m: 0, pl: { xs: 3, sm: 3.5 }, textAlign: 'left',
        fontFamily: 'Georgia, "Noto Sans", serif',
        fontSize: { xs: 16, sm: 20 }, fontWeight: 600, lineHeight: 1.45,
        '& li': { mb: 0.85, pl: 0.4 },
        '& li:last-child': { mb: 0 },
        '& li::marker': { fontWeight: 700 },
      }}>
        {items.map((item) => <li key={item}>{item}</li>)}
      </Box>
    </Box>
  );
}
