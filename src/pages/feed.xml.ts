import type { APIRoute } from 'astro';
import { changes } from '../data/changelog';

export const GET: APIRoute = () => {
  const items = changes
    .map(
      (change) => `<item>
        <title>${escapeXml(change.title)}</title>
        <pubDate>${new Date(change.date).toUTCString()}</pubDate>
        <description>${escapeXml(change.body)}</description>
      </item>`,
    )
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>Ways of Well-Being — what's new</title>
      <link>https://pragmaticarun.github.io/world-happiness-lifestyles/changelog/</link>
      <description>Changelog for the happiness lifestyles course.</description>
      ${items}
    </channel>
  </rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (ch) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[ch]!));
}
