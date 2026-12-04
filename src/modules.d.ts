/**
 * The type declaration that allows `.md`
 * Markdown files to be imported as a string
 */
declare module '*.md' {
  const content: string;
  export default content;
}
