import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import SceneArt from '../components/SceneArt';

describe('localized scene art', () => {
  it('keeps the report board light and uses one aligned mask', () => {
    const { container } = render(<SceneArt index={5} frame={2} art={{ reportBanner: 'Banner', report: 'Report' }} />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('style')).toContain('color-scheme: only light');
    const labels = container.querySelectorAll('div');
    expect(labels).toHaveLength(2);
    labels.forEach((label) => expect(label.getAttribute('style')).toContain('color-scheme: only light'));
    const rects = container.querySelectorAll('rect');
    expect(rects).toHaveLength(2);
    expect(rects[1].getAttribute('x')).toBe('1575');
    expect(rects[1].getAttribute('width')).toBe('126');
  });
});

