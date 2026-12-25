import assert from 'node:assert/strict';
import { test } from 'node:test';
import { markdownToHtml } from 'satteri';
import config from '../astro.config.mjs';
import { siteLinks, toSiteAddress } from './markdown-plugins.mjs';

test('a full address of this site becomes a path', () => {
  for (const [href, path] of [
    ['https://macro-evidence.com', '/'],
    ['https://macro-evidence.com/', '/'],
    ['https://macro-evidence.com/contribute', '/contribute'],
    ['https://www.macro-evidence.com/contribute', '/contribute'],
    ['HTTPS://Macro-Evidence.com/contribute', '/contribute'],
    ['https://macro-evidence.com/a/b#part', '/a/b#part'],
    ['https://macro-evidence.com/a?x=1#part', '/a?x=1#part'],
    ['https://macro-evidence.com?x=1', '/?x=1'],
    ['https://macro-evidence.com#part', '/#part'],
    ['https://macro-evidence.com/a/', '/a/'],
  ])
    assert.equal(toSiteAddress(href), path, href);
});

test('every other address stays as it is', () => {
  for (const href of [
    '/contribute',
    '#part',
    'mailto:hello@macro-evidence.com',
    'https://github.com/macro-evidence',
    'https://docs.macro-evidence.com/a',
    'https://macro-evidence.com.example.org/a',
    'https://macro-evidence.com@example.org/a',
    'https://macro-evidence.community/a',
    'https://macro-evidence.com:8443/a',
    'http://macro-evidence.com/a',
    'https://example.org/?to=https://macro-evidence.com/a',
    'https://macro-evidence.com//example.org',
    'https://macro-evidence.com/\\example.org',
    undefined,
  ])
    assert.equal(toSiteAddress(href), href, String(href));
});

test('the plugin rewrites links and leaves code as written', () => {
  const source = [
    '[inline](https://macro-evidence.com/a#part)',
    '[reference][b]',
    '<https://macro-evidence.com/c>',
    '`[code](https://macro-evidence.com/d)`',
    '> [!NOTE]\n> [note](https://macro-evidence.com/e)',
    '| Table |\n| --- |\n| [cell](https://macro-evidence.com/f) |',
    '[b]: https://macro-evidence.com/b',
  ].join('\n\n');
  const { html } = markdownToHtml(source, { hastPlugins: [siteLinks] });
  const hrefs = [...html.matchAll(/href="([^"]*)"/g)].map((match) => match[1]);
  assert.deepEqual(hrefs, ['/a#part', '/b', '/c', '/e', '/f']);
  assert.match(html, /\[code\]\(https:\/\/macro-evidence\.com\/d\)/);
});

test('the site configuration uses the plugin', () => {
  assert.ok(config.markdown.processor.options.hastPlugins.includes(siteLinks));
});
