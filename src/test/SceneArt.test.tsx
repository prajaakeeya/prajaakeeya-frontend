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
    const paths = container.querySelectorAll('path');
    expect(paths).toHaveLength(2);
    expect(paths[0].getAttribute('d')).toBe('M 1440 416 Q 1607 442 1774 416 L 1774 483 Q 1607 503 1440 483 Z');
    expect(paths[1].getAttribute('d')).toBe('M 1585 553 L 1710 553 L 1700 708 L 1575 708 Z');
    expect(paths[1].getAttribute('fill')).toBe('#faf8ee');
    const boxes = container.querySelectorAll('foreignObject');
    expect(boxes).toHaveLength(2);
    expect(boxes[0].getAttribute('x')).toBe('1445');
    expect(boxes[0].getAttribute('width')).toBe('324');
    expect(boxes[1].getAttribute('x')).toBe('1589');
    expect(boxes[1].getAttribute('width')).toBe('108');
  });
});

