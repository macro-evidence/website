// Plugins for the Markdown processor (Governance decision 0014).
// They keep the published text equal to the source text and keep the
// published markup equal to the hand-written pages.
import { defineHastPlugin, defineMdastPlugin } from 'satteri';

const NOTE_MARKER = /^\[!NOTE\]\s*\n?/;
const ALERT_MARKER = /^\[!(?!NOTE\])[A-Z]+\]/;

// The icon and label of a note block. The markup is identical to the note
// block of Governance decision 0013.
const NOTE_LABEL =
  '<p class="doc-note-label"><svg class="doc-note-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.25"></circle><path d="M8 7.25v3.75"></path><path d="M8 5.1h.01"></path></svg><span>Note</span></p>';

// A normative document contains no raw HTML or JSX tags.
export const markdownOnly = defineMdastPlugin({
  name: 'markdown-only',
  html(_node, ctx) {
    throw new Error(
      `${ctx.fileURL ?? 'A document'}: raw HTML or JSX is not allowed in a normative document.`,
    );
  },
});

// The Markdown processor writes a line break between the text of a list item
// and its nested list. The hand-written pages had none, so the item text read
// as two words. White space that touches a list block is removed. White space
// between two inline elements stays.
const LIST_BLOCKS = new Set(['li', 'ol', 'ul', 'p']);
const isListBlock = (node) =>
  node?.type === 'element' && LIST_BLOCKS.has(node.tagName);

// The note block, the table scroll wrapper, the focusable code block and the
// list white space.
export const documentElements = defineHastPlugin({
  name: 'document-elements',
  before(_root, ctx) {
    ctx.data.heading = '';
  },
  element: {
    filter: ['h2', 'h3', 'table', 'pre', 'blockquote', 'li', 'ol', 'ul'],
    visit(node, ctx) {
      if (node.tagName === 'h2' || node.tagName === 'h3') {
        ctx.data.heading = ctx.textContent(node);
        return;
      }
      if (
        node.tagName === 'li' ||
        node.tagName === 'ol' ||
        node.tagName === 'ul'
      ) {
        node.children.forEach((child, index) => {
          if (child.type !== 'text' || child.value.trim() !== '') return;
          const before = node.children[index - 1];
          const after = node.children[index + 1];
          if (!before || !after || isListBlock(before) || isListBlock(after)) {
            ctx.removeNode(child);
          }
        });
        return;
      }
      if (node.tagName === 'pre') {
        ctx.setProperty(node, 'tabIndex', 0);
        return;
      }
      if (node.tagName === 'table') {
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['table-scroll'],
            role: 'region',
            tabIndex: 0,
            ariaLabel: `Table, ${ctx.data.heading}`,
          },
          children: [],
        });
        return;
      }
      const paragraph = node.children.find((child) => child.type === 'element');
      const first = paragraph?.children?.[0];
      if (paragraph?.tagName !== 'p' || first?.type !== 'text') return;
      if (ALERT_MARKER.test(first.value)) {
        throw new Error(
          `${ctx.fileURL ?? 'A document'}: only the NOTE alert is defined in the Documentation Standards.`,
        );
      }
      if (!NOTE_MARKER.test(first.value)) return;
      ctx.setField(first, 'value', first.value.replace(NOTE_MARKER, ''));
      ctx.setField(node, 'tagName', 'div');
      ctx.setProperty(node, 'className', ['doc-note']);
      ctx.setProperty(node, 'role', 'note');
      ctx.prependChild(node, { type: 'raw', value: NOTE_LABEL });
    },
  },
});

// Authors write a link to a page of this site by its full address, so that the
// link also works where the Markdown source is read, for example on GitHub.
// The build writes it as a path, so that local and preview builds stay on their
// own host. An address that would read as another host stays as it is, and
// verify-dist then rejects it.
const SITE_ORIGIN = /^https:\/\/(?:www\.)?macro-evidence\.com(?=[/?#]|$)/i;

export function toSiteAddress(href) {
  if (typeof href !== 'string' || !SITE_ORIGIN.test(href)) return href;
  const rest = href.replace(SITE_ORIGIN, '');
  if (/^\/[/\\]/.test(rest)) return href;
  return rest.startsWith('/') ? rest : `/${rest}`;
}

export const siteLinks = defineHastPlugin({
  name: 'site-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = node.properties?.href;
      const address = toSiteAddress(href);
      if (address !== href) ctx.setProperty(node, 'href', address);
    },
  },
});
