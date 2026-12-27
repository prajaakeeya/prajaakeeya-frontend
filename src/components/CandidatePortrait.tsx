import { Box, Typography } from '@mui/material';

const sections = ['1. UNITE', '2. INTERVIEW', '3. NOMINATE'];
const source = '/intro-slides-20261227/Prajaakeeya%20intro%20slides.001.jpeg';

export default function CandidatePortrait({ alt, step, labels, force = false }: { alt: string; step: number; labels?: string[]; force?: boolean }) {
  return (
    <Box role="img" aria-label={alt} sx={{ display: force ? 'block' : { xs: 'block', sm: 'none' }, bgcolor: '#f8f4e9', color: '#0e2d34', p: 1 }}>
      {sections.map((label, index) => (
      <Box key={label} aria-hidden="true" sx={{ display: index === step ? 'block' : 'none', width: force ? 'min(100%, max(80px, calc((100dvh - 340px) * 0.889)))' : 'min(100%, max(80px, calc((100dvh - 300px) * 0.889)))', mx: 'auto' }}>
        <Typography sx={{ fontWeight: 800, textAlign: 'center', fontSize: 15, lineHeight: 1.2, mb: 0.5 }}>{labels?.[index] ?? label}</Typography>
          <Box sx={{ width: '100%', aspectRatio: '640 / 720', borderRadius: 1, backgroundImage: `url("${source}")`, backgroundRepeat: 'no-repeat', backgroundSize: '315% auto', backgroundPosition: `${3 + index * 47}% 82%` }} />
        </Box>
      ))}
    </Box>
  );
}
