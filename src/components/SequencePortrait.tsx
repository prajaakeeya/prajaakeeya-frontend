import SceneArt from './SceneArt';
import { Box, Typography } from '@mui/material';

const sequences: Record<number, string[]> = {
  1: ['1. STAND AS CANDIDATE', '2. VOTE', '3. ELECTED'],
  2: ['1. CONNECT & LISTEN', '2. DISCUSS & RESOLVE'],
  4: ['1. PREPARE OPTIONS', '2. POLL & VERDICT'],
  5: ['1. RECORD EXECUTION', '2. REAL-TIME UPDATES', '3. PRESENT FINAL REPORT'],
};

export const hasSequencePortrait = (index: number) => index in sequences;

export default function SequencePortrait({ index, alt, step, labels, force = false, art }: { index: number; alt: string; step: number; labels?: string[]; force?: boolean; art?: Record<string, string> }) {
  const sections = sequences[index];
  const source = `/intro-slides-20261227/Prajaakeeya%20intro%20slides.${String(index + 1).padStart(3, '0')}.jpeg`;
  const pair = sections.length === 2;
  return (
    <Box role="img" aria-label={alt} sx={{ display: force ? 'block' : { xs: 'block', sm: 'none' }, bgcolor: '#f8f4e9', color: '#0e2d34', p: 1.5 }}>
      {sections.map((label, i) => (
      <Box key={label} aria-hidden="true" sx={{ display: i === step ? 'block' : 'none', width: force ? (pair ? 'min(100%, max(80px, calc((100dvh - 380px) * 1.28)))' : 'min(100%, max(80px, calc((100dvh - 380px) * 0.889)))') : pair ? 'min(100%, max(80px, calc((100dvh - 340px) * 1.28)))' : 'min(100%, max(80px, calc((100dvh - 340px) * 0.889)))', mx: 'auto' }}>
          <Typography sx={{ fontWeight: 800, textAlign: 'center', fontSize: 15, lineHeight: 1.2, mb: 0.5, whiteSpace: 'normal' }}>{labels?.[i] ?? label}</Typography>
          <Box sx={{ width: '100%', aspectRatio: pair ? '640 / 500' : '640 / 720', position: 'relative', borderRadius: 1, backgroundImage: `url("${source}")`, backgroundRepeat: 'no-repeat', backgroundSize: pair ? '210% auto' : '315% auto', backgroundPosition: `${3 + i * (94 / (sections.length - 1))}% ${pair ? '95%' : index === 1 ? '94%' : '82%'}` }}><SceneArt index={index} frame={i} art={art} /></Box>
        </Box>
      ))}
    </Box>
  );
}
