import SceneArt from './SceneArt';
import { Box } from '@mui/material';

export const hasPanoramaPortrait = (index: number) => index === 3 || index === 7;

export default function PanoramaPortrait({ index, alt, step, force = false, art }: { index: number; alt: string; step: number; force?: boolean; art?: Record<string, string> }) {
  const source = `/intro-slides-20261227/Prajaakeeya%20intro%20slides.${String(index + 1).padStart(3, '0')}.jpeg`;
  return (
    <Box role="img" aria-label={alt} sx={{ display: force ? 'block' : { xs: 'block', sm: 'none' }, bgcolor: '#f8f4e9', color: '#0e2d34', p: 1.5 }}>
      {[0, 1].map((part) => (
      <Box key={part} aria-hidden="true" sx={{ display: part === step ? 'block' : 'none', width: force ? 'min(100%, max(80px, calc((100dvh - 370px) * 1.143)))' : 'min(100%, max(80px, calc((100dvh - 330px) * 1.143)))', mx: 'auto' }}>
          <Box sx={{ width: '100%', aspectRatio: '640 / 560', position: 'relative', borderRadius: 1, backgroundImage: `url("${source}")`, backgroundRepeat: 'no-repeat', backgroundSize: '190% auto', backgroundPosition: `${part === 0 ? '0%' : '100%'} 100%` }}><SceneArt index={index} frame={part} art={art} /></Box>
        </Box>
      ))}
    </Box>
  );
}
