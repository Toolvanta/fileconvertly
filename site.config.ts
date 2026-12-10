import type { SiteConfig } from "#shared/seo";

// Project #85 · Generators & Documents · local: http://localhost:4131
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Docs Kit",
  tagline: "Free Docs Kit tools that run in your browser",
  description: "Docs Kit: ADR Writer, OpenAPI to Markdown Docs Renderer, Keep a Changelog Linter, Markdown TOC Generator, Markdown Linter, Doc Comment Generator, Man Page Generator, Markdown Front Matter Editor, AsciiDoc Previewer and Markdown Converter, reStructuredText and Markdown Converter, BibTeX File Cleaner, Pandoc Command Builder, DOCX to PDF, DOCX to Plain Text/Markdown, Word Document Metadata and Comments Cleaner, EPUB Reader, EPUB to PDF Converter, EPUB Metadata and Cover Editor, EPUB to Text/HTML Extractor, Text to EPUB Maker, Merge EPUB Files, Comic Book Viewer (CBZ/CBR), Images to CBZ Builder, PDF Margin Cropper for E-Readers. Free tools that run in your browser — your files never leave your device.",
  url: "https://fileconvertlab.netlify.app",
  theme: { accent: "#91a7ff" },
  tools: [
    { slug: "", name: "ADR Writer", description: "I want a structured architecture decision record with context, options and consequences, ready for the repo." },
    { slug: "openapi-to-markdown-docs-renderer", name: "OpenAPI to Markdown Docs Renderer", description: "I want my OpenAPI file turned into readable Markdown API docs I can commit." },
    { slug: "keep-a-changelog-linter", name: "Keep a Changelog Linter", description: "I want to check that my CHANGELOG.md follows the Keep a Changelog format and fix the problems." },
    { slug: "markdown-toc-generator", name: "Markdown TOC Generator", description: "I need a table of contents with GitHub-style anchors that I can paste into my README." },
    { slug: "markdown-linter", name: "Markdown Linter", description: "I want my Markdown checked against common lint rules like heading levels, trailing spaces and list indentation." },
    { slug: "doc-comment-generator", name: "Doc Comment Generator", description: "I want a JSDoc, Javadoc, rustdoc or docstring skeleton generated from my function signature." },
    { slug: "man-page-generator", name: "Man Page Generator", description: "I need a roff man page created from a simple form or Markdown." },
    { slug: "markdown-front-matter-editor", name: "Markdown Front Matter Editor", description: "I want to edit front matter as a form and convert it between YAML, TOML and JSON." },
    { slug: "asciidoc-previewer-and-markdown-converter", name: "AsciiDoc Previewer and Markdown Converter", description: "I want to preview AsciiDoc and convert it to and from Markdown." },
    { slug: "restructuredtext-and-markdown-converter", name: "reStructuredText and Markdown Converter", description: "I need to convert Sphinx reStructuredText to Markdown or back." },
    { slug: "bibtex-file-cleaner", name: "BibTeX File Cleaner", description: "I want to tidy my .bib file by removing duplicates, normalising keys and fixing fields." },
    { slug: "pandoc-command-builder", name: "Pandoc Command Builder", description: "I need the right pandoc command for my input, output format and options." },
    { slug: "docx-to-pdf", name: "DOCX to PDF", description: "I want to convert a Word file to PDF without Word." },
    { slug: "docx-to-plain-text-markdown", name: "DOCX to Plain Text/Markdown", description: "I want the text out of a Word file." },
    { slug: "word-document-metadata-and-comments-cleaner", name: "Word Document Metadata and Comments Cleaner", description: "I want to remove tracked changes, comments and author names before sending a DOCX." },
    { slug: "epub-reader", name: "EPUB Reader", description: "I want to read an EPUB file in my browser." },
    { slug: "epub-to-pdf-converter", name: "EPUB to PDF Converter", description: "I want to print or read my EPUB as a PDF." },
    { slug: "epub-metadata-and-cover-editor", name: "EPUB Metadata and Cover Editor", description: "I want to fix the title, author and cover of my e-book." },
    { slug: "epub-to-text-html-extractor", name: "EPUB to Text/HTML Extractor", description: "I want the plain text of an e-book." },
    { slug: "text-to-epub-maker", name: "Text to EPUB Maker", description: "I want to turn my story or document into an EPUB." },
    { slug: "merge-epub-files", name: "Merge EPUB Files", description: "I want to combine two EPUBs into one book." },
    { slug: "comic-book-viewer-cbz-cbr", name: "Comic Book Viewer (CBZ/CBR)", description: "I want to read comic archives in my browser." },
    { slug: "images-to-cbz-builder", name: "Images to CBZ Builder", description: "I want to pack scanned pages into a CBZ comic file." },
    { slug: "pdf-margin-cropper-for-e-readers", name: "PDF Margin Cropper for E-Readers", description: "My PDF has wide margins and is tiny on my Kindle." },
  ],
};
