import { Box, Typography } from '@mui/material';

const source = '/intro-slides-20261227/Prajaakeeya%20intro%20slides.007.jpeg';
const frames = [
  { viewBox: '70 240 605 810', after: '↓' },
  { viewBox: '890 210 590 420', after: 'OR' },
  { viewBox: '885 648 465 370', after: '↓' },
  { viewBox: '1450 648 430 370', after: '' },
];

const localizedViews = ['70 320 605 730', '898 330 590 240', '885 720 465 298', '1450 735 400 283'];
const labels = ['6-MONTH POLL', 'IF SATISFACTORY', 'OR: IF MORE THAN 50% REJECT', 'IF REJECTED AGAIN'];
export default function EvaluationPortrait({ alt, step, captions, force = false, art }: { alt: string; step: number; captions?: string[]; force?: boolean; art?: { poll: string; satisfactory: string; unsatisfactory: string; banner: string } }) {
  return (
    <Box role="img" aria-label={alt} sx={{ display: force ? 'block' : { xs: 'block', sm: 'none' }, bgcolor: '#f8f4e9', color: '#0e2d34', p: 1.5 }}>
      {frames.map(({ viewBox }, i) => {
        const crop = captions ? localizedViews[i] : viewBox;
        const [, , width, height] = crop.split(' ').map(Number);
        return (
        <Box key={viewBox} aria-hidden="true" sx={{ display: i === step ? 'block' : 'none' }}>
          <Typography sx={{ textAlign: 'center', fontWeight: 800, fontSize: 14, lineHeight: 1.2, mb: 0.5 }}>{captions?.[i] ?? labels[i]}</Typography>
          <svg viewBox={crop} style={{ display: 'block', width: '100%', height: 'auto', maxWidth: `max(80px, calc((100dvh - ${force ? 400 : 380}px) * ${width / height}))`, overflow: 'hidden', margin: 'auto', borderRadius: 4 }}>
            <image href={source} width="1920" height="1080" />
            {art && i === 0 && <>
              <g transform="rotate(-7 286 460)">
                <rect x="200" y="380" width="172" height="160" fill="#e5f1f6" />
                <foreignObject x="205" y="384" width="162" height="152">
                  <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center", fontFamily: "sans-serif", fontWeight: 700, color: "#142a32", lineHeight: 1.1}}>
                    <div style={{fontSize: 18, marginBottom: 8}}>{art.poll}</div>
                    <div style={{fontSize: 15}}>{art.satisfactory} /<br />{art.unsatisfactory}?</div>
                  </div>
                </foreignObject>
              </g>
              <rect x="410" y="365" width="245" height="100" fill="#fdf9e9" />
              <foreignObject x="414" y="369" width="237" height="92">
                <div style={{height: "100%", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: "sans-serif", fontWeight: 700, fontSize: 18, lineHeight: 1.1, color: "#182c31"}}>{art.banner}</div>
              </foreignObject>
            </>}
          </svg>
        </Box>
        );
      })}
    </Box>
  );
}
