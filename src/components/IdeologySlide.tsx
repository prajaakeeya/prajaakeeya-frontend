import { Box } from '@mui/material';
export default function IdeologySlide({ items }: { items: string[] }) {
  return (
    <Box component="ol" sx={{ m: 0, px: { xs: 3, sm: 5 }, py: { xs: 2, sm: 3 }, color: '#0e2d34', textAlign: 'left', fontSize: { xs: 16, sm: 20 }, lineHeight: 1.45, '& li': { mb: 1 } }}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </Box>
  );
}
