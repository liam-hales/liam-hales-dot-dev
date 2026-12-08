'use server';

import pdfMake from 'pdfmake';
import { Content, ContentText } from 'pdfmake/interfaces';
import { marked, MarkedToken, Token } from 'marked';

/**
 * Describes the formatting applied
 * to a piece of PDF text
 */
interface TextFormat {
  readonly bold?: boolean;
  readonly italics?: boolean;
  readonly link?: string;
  readonly color?: string;
}

/**
 * Used to narrow a Markdown token to one of the built-in
 * `marked` tokens, rather than a custom extension token
 *
 * @param token The Markdown token
 * @returns Whether the token is a built-in `marked` token
 */
const isMarkedToken = (token: Token): token is MarkedToken => {
  return marked.defaults.extensions?.renderers[token.type] == null;
};

/**
 * Used to convert inline Markdown tokens, such as
 * bold, italic, link and code text, to PDF text
 *
 * @param tokens The inline Markdown tokens
 * @param format The formatting to apply to the text
 *
 * @returns The PDF text
 */
const toText = (tokens: Token[], format: TextFormat = {}): ContentText[] => {
  return tokens
    .filter(isMarkedToken)
    .flatMap((token) => {
      switch (token.type) {
        case 'strong':
          return toText(token.tokens, {
            ...format,
            bold: true,
          });

        case 'em':
          return toText(token.tokens, {
            ...format,
            italics: true,
          });

        case 'link':
          return toText(token.tokens, {
            ...format,
            link: token.href,
            color: '#a9583e',
          });

        case 'codespan':
          // Render code, such as a command, in a mono font
          // and keep it upright even inside italic text
          return {
            ...format,
            text: token.text,
            font: 'courier',
            italics: false,
          };

        case 'text':
          // Markdown treats single line breaks in
          // a paragraph as a space between words
          return (token.tokens != null)
            ? toText(token.tokens, format)
            : {
                ...format,
                text: token.text.replace(/\n/g, ' '),
              };

        default:
          return [];
      }
    });
};

/**
 * Used to convert block Markdown tokens, such as
 * headings, paragraphs and lists, to PDF content
 *
 * @param tokens The block Markdown tokens
 * @returns The PDF content
 */
const toContent = (tokens: Token[]): Content[] => {
  return tokens
    .filter(isMarkedToken)
    .flatMap((token): Content[] => {
      switch (token.type) {
        case 'heading':
          return [
            {
              text: toText(token.tokens),
              style: `heading${token.depth}`,
              headlineLevel: 1,
            },
          ];

        case 'paragraph': {
          // A paragraph that is entirely italic, such as
          // a date, is rendered as a smaller meta line
          const isMeta = (
            token.tokens.length === 1 &&
            token.tokens[0].type === 'em'
          );

          return [
            {
              text: toText(token.tokens),
              style: (isMeta === true) ? 'meta' : 'paragraph',
            },
          ];
        }

        case 'text':
          return [
            {
              text: toText([token]),
            },
          ];

        case 'list':
          return [
            {
              ul: token.items.map((item) => toContent(item.tokens)),
              style: 'paragraph',
            },
          ];

        case 'blockquote':
          // Render the quote inside a single cell table, as it's
          // the only way to draw a bar down the left of the text
          return [
            {
              table: {
                widths: ['*'],
                body: [
                  [toContent(token.tokens)],
                ],
              },
              layout: {
                hLineWidth: () => 0,
                vLineWidth: (index) => (index === 0) ? 2 : 0,
                vLineColor: () => '#cc785c',
                paddingLeft: () => 8,
                paddingBottom: () => 0,
              },
              margin: [0, 6, 0, 0],
            },
          ];

        default:
          return [];
      }
    });
};

/**
 * Used to build a PDF from the given Markdown and
 * return it as a data URL, ready to be downloaded
 *
 * @param markdown The Markdown to build the PDF from
 * @returns The PDF data URL
 */
const buildPdf = async (markdown: string): Promise<string> => {
  // Only allow the standard Helvetica and Courier fonts to
  // be loaded, blocking access to any other local files or URLs
  pdfMake.setLocalAccessPolicy((path) => path.startsWith('Helvetica') || path.startsWith('Courier'));
  pdfMake.setUrlAccessPolicy(() => false);

  // Use the standard PDF fonts, which every PDF
  // reader has, so no font files are needed
  pdfMake.setFonts({
    helvetica: {
      normal: 'Helvetica',
      bold: 'Helvetica-Bold',
      italics: 'Helvetica-Oblique',
      bolditalics: 'Helvetica-BoldOblique',
    },
    courier: {
      normal: 'Courier',
      bold: 'Courier-Bold',
      italics: 'Courier-Oblique',
      bolditalics: 'Courier-BoldOblique',
    },
  });

  // Lay out the Markdown content
  // using the PDF styles
  const pdf = pdfMake.createPdf({
    content: toContent(marked.lexer(markdown)),
    // Use a smaller margin at the top and bottom of
    // each page, so each section fits on fewer pages
    pageMargins: [40, 30, 40, 30],
    defaultStyle: {
      font: 'helvetica',
      fontSize: 9.5,
      lineHeight: 1.3,
    },
    styles: {
      heading1: {
        fontSize: 24,
        bold: true,
        margin: [0, 0, 0, 4],
      },
      heading2: {
        fontSize: 13,
        bold: true,
        margin: [0, 20, 0, 8],
      },
      heading3: {
        fontSize: 10.5,
        bold: true,
        margin: [0, 6, 0, 2],
      },
      paragraph: {
        margin: [0, 0, 0, 6],
      },
      meta: {
        fontSize: 8.5,
        color: '#6b665e',
        margin: [0, 0, 0, 3],
      },
    },
    // Move a heading to the next page if it would otherwise be
    // left at the bottom of a page, apart from its content
    pageBreakBefore: (node, nodeQueries) => {
      // Ignore any headings below it, such as a subheading,
      // so they move to the next page together
      const followingContent = nodeQueries
        .getFollowingNodesOnPage()
        .filter((followingNode) => followingNode.headlineLevel !== 1);

      return node.headlineLevel === 1 &&
        followingContent.length < 3 &&
        nodeQueries.getNodesOnNextPage().length > 0;
    },
  });

  return await pdf.getDataUrl();
};

export default buildPdf;
