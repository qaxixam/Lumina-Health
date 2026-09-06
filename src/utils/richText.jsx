// utils/richText.js
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { documentToPlainTextString } from '@contentful/rich-text-plain-text-renderer';
import { BLOCKS, MARKS, INLINES } from '@contentful/rich-text-types';

// Default render options for rich text
export const renderOptions = {
  renderMark: {
    [MARKS.BOLD]: (text) => <strong className="font-bold">{text}</strong>,
    [MARKS.ITALIC]: (text) => <em className="italic">{text}</em>,
    [MARKS.UNDERLINE]: (text) => <u className="underline">{text}</u>,
    [MARKS.CODE]: (text) => (
      <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">{text}</code>
    ),
  },
  renderNode: {
    [BLOCKS.HEADING_1]: (node, children) => (
      <h1 className="text-4xl font-bold mt-8 mb-4">{children}</h1>
    ),
    [BLOCKS.HEADING_2]: (node, children) => (
      <h2 className="text-3xl font-bold mt-6 mb-3">{children}</h2>
    ),
    [BLOCKS.HEADING_3]: (node, children) => (
      <h3 className="text-2xl font-semibold mt-5 mb-3">{children}</h3>
    ),
    [BLOCKS.HEADING_4]: (node, children) => (
      <h4 className="text-xl font-semibold mt-4 mb-2">{children}</h4>
    ),
    [BLOCKS.HEADING_5]: (node, children) => (
      <h5 className="text-lg font-semibold mt-4 mb-2">{children}</h5>
    ),
    [BLOCKS.HEADING_6]: (node, children) => (
      <h6 className="text-base font-semibold mt-4 mb-2">{children}</h6>
    ),
    [BLOCKS.PARAGRAPH]: (node, children) => (
      <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
    ),
    [BLOCKS.UL_LIST]: (node, children) => (
      <ul className="list-disc pl-6 mb-4 space-y-2">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (node, children) => (
      <ol className="list-decimal pl-6 mb-4 space-y-2">{children}</ol>
    ),
    [BLOCKS.LIST_ITEM]: (node, children) => (
      <li className="text-gray-700">{children}</li>
    ),
    [BLOCKS.QUOTE]: (node, children) => (
      <blockquote className="border-l-4 border-[rgb(121,59,44)] pl-4 italic text-gray-600 my-4">
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => <hr className="my-8 border-gray-200" />,
    [BLOCKS.EMBEDDED_ENTRY]: (node) => {
      // Handle embedded entries (like images, videos)
      return <div className="my-4">{node.data.target?.fields?.title || 'Embedded Content'}</div>;
    },
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      // Handle embedded assets (images)
      const asset = node.data.target;
      if (asset?.fields?.file?.url) {
        return (
          <img
            src={asset.fields.file.url?.startsWith("//") ? `https:${asset.fields.file.url}` : asset.fields.file.url}
            alt={asset.fields.title || 'Image'}
            className="w-full rounded-lg my-4"
          />
        );
      }
      return null;
    },
    [INLINES.HYPERLINK]: (node, children) => (
      <a
        href={node.data.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[rgb(121,59,44)] hover:underline"
      >
        {children}
      </a>
    ),
    [INLINES.ENTRY_HYPERLINK]: (node, children) => (
      <a href={`/post/${node.data.target.sys.id}`} className="text-[rgb(121,59,44)] hover:underline">
        {children}
      </a>
    ),
    [INLINES.ASSET_HYPERLINK]: (node, children) => (
      <a
        href={node.data.target.fields.file.url?.startsWith("//") ? `https:${node.data.target.fields.file.url}` : node.data.target.fields.file.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[rgb(121,59,44)] hover:underline"
      >
        {children}
      </a>
    ),
  },
};

// Custom render options for card preview (no images or complex embeds)
export const cardRenderOptions = {
  ...renderOptions,
  renderNode: {
    ...renderOptions.renderNode,
    [BLOCKS.EMBEDDED_ASSET]: () => null, // Don't render images in cards
    [BLOCKS.EMBEDDED_ENTRY]: () => null, // Don't render embedded entries in cards
    [BLOCKS.UL_LIST]: (node, children) => (
      <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (node, children) => (
      <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>
    ),
    [BLOCKS.PARAGRAPH]: (node, children) => (
      <p className="text-gray-600 text-sm mb-2">{children}</p>
    ),
  },
};

// Function to render rich text to React components
export function renderRichText(content, options = renderOptions) {
  if (!content) return null;
  return documentToReactComponents(content, options);
}

// Function to convert rich text to plain text
export function getPlainText(content, maxLength = null) {
  if (!content) return '';
  const text = documentToPlainTextString(content);
  if (maxLength && text.length > maxLength) {
    return text.substring(0, maxLength) + '...';
  }
  return text;
}

// Function to get plain text for card preview (with max length)
export function getCardText(content, maxLength = 120) {
  return getPlainText(content, maxLength);
}

// Function to check if rich text is empty
export function isEmptyRichText(content) {
  if (!content) return true;
  const text = documentToPlainTextString(content);
  return text.trim().length === 0;
}

// Function to extract first paragraph from rich text
export function getFirstParagraph(content) {
  if (!content) return '';
  const text = documentToPlainTextString(content);
  const paragraphs = text.split('\n').filter(p => p.trim());
  return paragraphs[0] || '';
}

// Export all as default
export default {
  renderRichText,
  getPlainText,
  getCardText,
  isEmptyRichText,
  getFirstParagraph,
  renderOptions,
  cardRenderOptions,
};