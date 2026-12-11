type LexicalNode = {
  type: string;
  children?: LexicalNode[];
  text?: string;
  format?: number;
  listType?: string;
};

type LexicalData = { root: LexicalNode };

/** Extracts plain text from a Lexical JSON document (for meta descriptions, JSON-LD). */
export function lexicalToPlainText(data: unknown): string {
  if (!data || typeof data !== 'object') return '';
  const root = (data as LexicalData).root;
  if (!root) return '';
  return extractText(root).replace(/\s+/g, ' ').trim();
}

/** Converts a Lexical JSON document to an HTML string (for rendering in the frontend). */
export function lexicalToHtml(data: unknown): string {
  if (!data || typeof data !== 'object') return '';
  const root = (data as LexicalData).root;
  if (!root) return '';
  return renderNode(root);
}

function extractText(node: LexicalNode): string {
  if (node.type === 'text') return node.text ?? '';
  if (!node.children) return '';
  return node.children.map(extractText).join(' ');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderNode(node: LexicalNode): string {
  const inner = () => node.children?.map(renderNode).join('') ?? '';

  switch (node.type) {
    case 'root':
      return inner();
    case 'paragraph': {
      const content = inner();
      if (!content.trim()) return '';
      return `<p>${content}</p>`;
    }
    case 'text': {
      let text = escapeHtml(node.text ?? '');
      if (!text) return '';
      const f = node.format ?? 0;
      if (f & 2) text = `<em>${text}</em>`;
      if (f & 1) text = `<strong>${text}</strong>`;
      return text;
    }
    case 'list': {
      const tag = node.listType === 'number' ? 'ol' : 'ul';
      return `<${tag}>${inner()}</${tag}>`;
    }
    case 'listitem':
      return `<li>${inner()}</li>`;
    case 'linebreak':
      return '<br />';
    default:
      return inner();
  }
}
