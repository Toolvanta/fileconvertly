# Docs Kit (fileconvertlab.netlify.app)

Docs Kit is a set of 24 browser tools for two kinds of documents: the text files developers and technical writers keep in a repository (ADRs, changelogs, Markdown, AsciiDoc, reStructuredText, man pages, BibTeX, OpenAPI) and the files readers and writers carry between apps (Word files, EPUB books, CBZ comics, PDFs for e-readers). Everything is converted, checked and rebuilt inside the browser, so drafts, manuscripts and internal API specs are never uploaded. This README is the build prompt: an AI agent given only this file should be able to finish the site to a high standard.

The folder is `.` (repo root), but the live domain is fileconvertlab.netlify.app. Use the domain in every canonical URL, OG tag and sitemap.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://fileconvertlab.netlify.app |
| Category | B. PDF & Documents |
| Sister projects | PDF Studio (`apps/pdfweave`, pdfweave.netlify.app), Business Document Maker (`apps/dockit`, toolvanta-dockit.netlify.app), Office Letter Generator (`apps/letterkit`, letterkit.netlify.app), Printables (`apps/printkit`, toolvanta-printkit.netlify.app) |
| Local dev port | 4131 (`npm run dev`, then http://localhost:4131) |
| Tools ready | 0 of 24. Every page is a placeholder, so the live site shows only the coming-soon page |
| Audience 1: developers and tech leads | Writing an ADR before a design review, linting `CHANGELOG.md` before a release, generating docs from `openapi.yaml`, writing a man page for a CLI, building a pandoc command they keep forgetting |
| Audience 2: technical writers and docs maintainers | Moving a Sphinx project from reStructuredText to Markdown, previewing AsciiDoc, fixing front matter across a static site, adding a table of contents to a long README |
| Audience 3: students and researchers | Cleaning a `.bib` file before submitting a thesis, turning a Word chapter into Markdown, converting a DOCX assignment to PDF on a phone without Word |
| Audience 4: readers and self-publishing writers | Reading an EPUB or comic on a laptop with no app, fixing a book's title and cover, turning a story into an EPUB, cropping a PDF so it is readable on a 6 inch e-reader |
| One-line promise | Convert, check and fix your docs and e-books in the browser, one clear step at a time, with nothing uploaded. |

## 2. Prompt for the AI agent

You are building Docs Kit, a free toolkit at fileconvertlab.netlify.app (folder `.` (repo root)) in a Next.js monorepo. The product goal: whatever document format someone is stuck with, they get from "I have this file" to "I have the file I need" in three guided steps, with a preview before they download and an honest note when a conversion loses something.

The users are developers, technical writers, students and e-book readers. They know what they want ("this CHANGELOG fails our release check", "this EPUB has the wrong cover", "this PDF is unreadable on my Kindle") but not which command-line tool does it, and they do not want to install pandoc, Calibre or Word to find out. Many of their files are private: internal API specs, unpublished manuscripts, thesis drafts.

The standard to beat is the generic online file-converter sites that upload everything, show ads around a single "Convert" button and give no preview or error detail, and the single-purpose open-source web demos that work but look like test pages. Beat both: show exactly what will change, explain lint errors line by line, and produce files that open cleanly in the real target apps (GitHub, Kindle, Apple Books, Sphinx, `man`).

Hard constraints:

- Browser only: no server, no upload, no database, no paid API. Use JSZip, markdown-it or remark, Asciidoctor.js, js-yaml, smol-toml, mammoth, docx-preview, epub.js, pdf.js and pdf-lib, each loaded on demand inside the tool or a Web Worker.
- Next.js static export (`output: "export"`): content rendered at build time, tools as client islands.
- English plus 10 locales (es, pt, fr, de, ru, ar, ur, hi, id, zh), with RTL for Arabic and Urdu (section 6).
- The visual identity in section 5: Outfit and Nunito Sans, office blue `#2563EB` on paper white, the wizard layout and the corner-swap step marker. Replace the scaffold's Inter, Poppins and `#91a7ff`.
- SEO from sections 7 and 8; the quality rules in section 9.

Order of work:

1. Identity, wizard shell and shared step components; add `navGroups` to `site.config.ts` with the four groups in section 4.
2. Shared `lib/` helpers: file sniffing, ZIP read and write, Markdown slugger, YAML/TOML/JSON front matter codec, download helpers, with unit tests.
3. Tools in the build order at the end of section 3. Set `ready: true` only when a tool meets its spec, its tests pass and the bundle check passes.
4. English content from section 8, then locales in the section 6 order.
5. Technical SEO, legal pages, sponsor list, Lighthouse and link checks, deploy.

Do not claim pixel-perfect Word conversion or support for formats the code does not read. Never send file names or contents to analytics.

## 3. Tools and features

All 24 tools are Coming soon. Priority: P1 high search demand and core, P2 steady demand, P3 niche but cheap once shared code exists.

| Tool | Route | Status | Priority |
|---|---|---|---|
| ADR Writer | `/` | Coming soon | P2 |
| OpenAPI to Markdown Docs Renderer | `/openapi-to-markdown-docs-renderer/` | Coming soon | P2 |
| Keep a Changelog Linter | `/keep-a-changelog-linter/` | Coming soon | P3 |
| Markdown TOC Generator | `/markdown-toc-generator/` | Coming soon | P1 |
| Markdown Linter | `/markdown-linter/` | Coming soon | P2 |
| Doc Comment Generator | `/doc-comment-generator/` | Coming soon | P3 |
| Man Page Generator | `/man-page-generator/` | Coming soon | P3 |
| Markdown Front Matter Editor | `/markdown-front-matter-editor/` | Coming soon | P3 |
| AsciiDoc Previewer and Markdown Converter | `/asciidoc-previewer-and-markdown-converter/` | Coming soon | P2 |
| reStructuredText and Markdown Converter | `/restructuredtext-and-markdown-converter/` | Coming soon | P2 |
| BibTeX File Cleaner | `/bibtex-file-cleaner/` | Coming soon | P2 |
| Pandoc Command Builder | `/pandoc-command-builder/` | Coming soon | P3 |
| DOCX to PDF | `/docx-to-pdf/` | Coming soon | P1 |
| DOCX to Plain Text/Markdown | `/docx-to-plain-text-markdown/` | Coming soon | P1 |
| Word Document Metadata and Comments Cleaner | `/word-document-metadata-and-comments-cleaner/` | Coming soon | P2 |
| EPUB Reader | `/epub-reader/` | Coming soon | P1 |
| EPUB to PDF Converter | `/epub-to-pdf-converter/` | Coming soon | P1 |
| EPUB Metadata and Cover Editor | `/epub-metadata-and-cover-editor/` | Coming soon | P2 |
| EPUB to Text/HTML Extractor | `/epub-to-text-html-extractor/` | Coming soon | P2 |
| Text to EPUB Maker | `/text-to-epub-maker/` | Coming soon | P2 |
| Merge EPUB Files | `/merge-epub-files/` | Coming soon | P3 |
| Comic Book Viewer (CBZ/CBR) | `/comic-book-viewer-cbz-cbr/` | Coming soon | P2 |
| Images to CBZ Builder | `/images-to-cbz-builder/` | Coming soon | P3 |
| PDF Margin Cropper for E-Readers | `/pdf-margin-cropper-for-e-readers/` | Coming soon | P2 |

### Shared rules for every tool

- **Three-step wizard:** step 1 Input (drop, open or paste), step 2 Options (only what matters for this tool, with defaults chosen), step 3 Result (preview, warnings, download, next action). People can jump back to any finished step.
- **File sniffing:** detect formats by content, not extension: ZIP signature `PK\x03\x04` then `mimetype` entry (`application/epub+zip`) or `[Content_Types].xml` (DOCX); `%PDF-` for PDF; RAR signature `Rar!` for CBR. A wrong file gets "This looks like a DOCX file, not an EPUB. Did you mean DOCX to PDF?" with a link.
- **Size:** soft warning above 100 MB; ZIP bombs guarded by a 1 GB uncompressed cap and a 10,000 entry cap.
- **Text input:** editors use CodeMirror 6 with line numbers, loaded only on tools with an editor.
- **Privacy:** files stay in memory. Text drafts autosave to `localStorage` under `fileconvertly:<tool>:draft` only on text-in tools, with a "Clear draft" button. Settings go in `fileconvertly:<tool>:settings`.
- **Output names:** `<original-name>.<new-ext>` or `<original-name>-clean.<ext>`.

### ADR Writer (`/`)

The home tool. Produces an Architecture Decision Record ready to commit.

- **Default flow:** pick the "Nygard" template; fill title, context, decision, consequences; the Markdown preview updates live; "Download 0007-use-postgres-for-audit-log.md".
- **Inputs and controls:** template (Michael Nygard's original, MADR with options and pros and cons, Y-statement); ADR number (default 1, or "next" from a pasted list of existing file names); title; status (Proposed, Accepted, Deprecated, Superseded by ADR-N); date (today, ISO 8601); deciders; context; considered options (add, remove, reorder, each with pros and cons); decision outcome; consequences (positive, negative); links.
- **Outputs:** Markdown file named `NNNN-kebab-title.md`, copy to clipboard, AsciiDoc export, a "superseded" patch line to paste into the older ADR.
- **Advanced options:** file name zero-padding 3 or 4 digits; front matter on or off (YAML with status and date for docs sites); template sections can be hidden.
- **Validation and edge cases:** empty decision blocks download with "Add the decision before downloading"; titles with slashes or emoji are slugified to ASCII; "Superseded by" requires a number.
- **Presets and examples:** "Use PostgreSQL for the audit log", "Move CI from Jenkins to GitHub Actions", "Adopt feature flags for the payments rollout" as filled examples.
- **Formula or method:** templates follow the published Nygard format and the MADR project's template (cite both, check the current MADR version before launch).
- **Privacy note:** the draft autosaves to `fileconvertly:adr-writer:draft`; nothing is sent anywhere.

### OpenAPI to Markdown Docs Renderer (`/openapi-to-markdown-docs-renderer/`)

- **Default flow:** paste or open `openapi.yaml` or `.json`; the spec is validated; a Markdown document with a table of contents, one section per tag and endpoint renders; download `API.md`.
- **Inputs and controls:** spec input; group by tag or by path; include examples on or off; include schemas section on or off; heading level start (1 or 2); code sample language for requests (curl, fetch, Python requests).
- **Outputs:** single Markdown file, or a ZIP with one file per tag plus an index; HTML preview.
- **Advanced options:** resolve internal `$ref`s (external URLs are not fetched; the page says why); hide deprecated operations; show required fields in bold.
- **Validation and edge cases:** Swagger 2.0 input detected and converted in memory with a note; OpenAPI 3.0 and 3.1 both supported; circular schemas shown as "see SchemaName" instead of infinite nesting; invalid YAML errors show line and column.
- **Presets and examples:** the Petstore sample spec loaded by "Try an example".
- **Formula or method:** `@apidevtools/swagger-parser` (browser build) for parse and validate; custom renderer to Markdown tables for parameters (name, in, type, required, description).
- **Privacy note:** specs are often internal; the page states they never leave the tab. Draft saved locally with a clear button.

### Keep a Changelog Linter (`/keep-a-changelog-linter/`)

- **Default flow:** paste `CHANGELOG.md`; each problem is listed with line number and a one-click fix where safe; download the fixed file.
- **Inputs and controls:** paste or open; version scheme (Semantic Versioning, CalVer, any); date format check (ISO 8601 `YYYY-MM-DD`); require `[Unreleased]` section on or off; require link references at the bottom on or off.
- **Outputs:** problem list (error, warning), fixed file, diff of changes, a "release this version" helper that moves Unreleased into a new version with today's date.
- **Advanced options:** allowed change types (Added, Changed, Deprecated, Removed, Fixed, Security) with custom extras; sort versions descending check; compare link generation for GitHub, GitLab, Bitbucket URL patterns.
- **Validation and edge cases:** duplicate versions; versions out of order; empty sections; non-ISO dates like `12/03/2026`; "YANKED" tags; headings at the wrong level.
- **Presets and examples:** a messy sample with six typical problems.
- **Formula or method:** rules follow the Keep a Changelog 1.1.0 text and SemVer 2.0.0 precedence (unit tests for `1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-beta < 1.0.0`).
- **Privacy note:** text stays local; settings saved.

### Markdown TOC Generator (`/markdown-toc-generator/`)

- **Default flow:** paste a README; a bullet list of links to H2 and H3 headings appears with GitHub-style anchors; copy.
- **Inputs and controls:** heading levels min and max (default 2 to 3); list style (`-`, `*`, numbered); indent 2 or 4 spaces; anchor style (GitHub, GitLab, Bitbucket, plain); insert between `<!-- toc -->` markers on or off.
- **Outputs:** TOC text, full document with TOC inserted, preview.
- **Advanced options:** skip headings inside code fences (always on); skip the first H1; exclude headings by text.
- **Validation and edge cases:** duplicate headings get `-1`, `-2` suffixes the way GitHub does; headings with emoji, punctuation, Urdu or Chinese characters; Setext headings (`===` underline); headings with inline code and links.
- **Presets and examples:** a long open-source README; a docs page in Urdu.
- **Formula or method:** GitHub slug rules (lowercase, remove punctuation except hyphens and spaces, spaces to hyphens, duplicates numbered), tested against the `github-slugger` package output.
- **Privacy note:** local only; options saved.

### Markdown Linter (`/markdown-linter/`)

- **Default flow:** paste Markdown; problems appear inline in the editor and in a list with rule IDs; "Fix all safe problems" applies fixes.
- **Inputs and controls:** rule set (markdownlint defaults, strict, relaxed); per-rule toggles; config import from `.markdownlint.json` or `.markdownlint.yaml`; export config.
- **Outputs:** problem list with rule ID (for example MD001 heading levels, MD009 trailing spaces, MD007 list indent), fixed text, diff.
- **Advanced options:** line length limit 80 to 200 or off; front matter ignored; custom allowed HTML elements.
- **Validation and edge cases:** very long files linted in a worker; tables with pipes inside code; mixed CRLF and LF.
- **Presets and examples:** sample with 10 common problems.
- **Formula or method:** the `markdownlint` library's browser bundle, so results match the CLI and VS Code extension.
- **Privacy note:** local only; config saved.

### Doc Comment Generator (`/doc-comment-generator/`)

- **Default flow:** paste a function signature; pick language (auto-detected); a doc comment skeleton with each parameter and the return value appears; copy.
- **Inputs and controls:** language (TypeScript/JavaScript JSDoc, Java Javadoc, Rust rustdoc, Python docstring in Google, NumPy or reST style, C# XML docs, Go comments, PHP PHPDoc); include types on or off; placeholder descriptions on or off.
- **Outputs:** comment block, the signature with the comment above it.
- **Advanced options:** `@throws` and `@example` sections; line width.
- **Validation and edge cases:** default values, rest parameters, generics, destructured parameters (`{ a, b }` become `options.a`), Python `*args, **kwargs`, Rust lifetimes; unparseable input asks to paste only the signature line.
- **Presets and examples:** one signature per language.
- **Formula or method:** per-language parsing with small hand-written parsers or tree-sitter WASM grammars loaded per language (check size budget).
- **Privacy note:** code stays in the tab; language choice saved.

### Man Page Generator (`/man-page-generator/`)

- **Default flow:** fill name, section (1), short description, synopsis, options and examples; preview as it would look in a terminal; download `mytool.1`.
- **Inputs and controls:** name; section 1 to 8 with a short explanation of each; date; version; synopsis lines; options (flag, argument, description); description; examples; see also; author; or "Import from Markdown" using headings NAME, SYNOPSIS, DESCRIPTION, OPTIONS.
- **Outputs:** roff (`man` macros) file, terminal-style preview, Markdown export.
- **Advanced options:** `mdoc` macros instead of `man`; gzip output (`mytool.1.gz`).
- **Validation and edge cases:** escape backslashes and leading dots and apostrophes (roff control characters); hyphens in options written as `\-`; empty sections omitted.
- **Presets and examples:** a CLI called `imgsqueeze` with 6 options.
- **Formula or method:** man(7) macro set; preview renders the roff with a small in-browser formatter (no `groff` binary).
- **Privacy note:** draft saved locally with a clear button.

### Markdown Front Matter Editor (`/markdown-front-matter-editor/`)

- **Default flow:** paste a Markdown file with front matter; fields become a form; edit; download the file with clean front matter.
- **Inputs and controls:** detected format (YAML `---`, TOML `+++`, JSON `{`); output format; form fields by type (text, date, list of tags, boolean, number); add and remove fields; key order.
- **Outputs:** updated file, front matter alone in YAML, TOML or JSON.
- **Advanced options:** batch mode: drop many `.md` files, set one key (for example `draft: false`) across all, download a ZIP.
- **Validation and edge cases:** YAML anchors, multi-line strings, dates that YAML would turn into Date objects (keep as written), quotes needed for `:` and `#`, TOML tables.
- **Presets and examples:** Hugo, Jekyll, Astro, Docusaurus front matter samples.
- **Formula or method:** js-yaml and smol-toml round-trip tests.
- **Privacy note:** local only.

### AsciiDoc Previewer and Markdown Converter (`/asciidoc-previewer-and-markdown-converter/`)

- **Default flow:** paste AsciiDoc; a rendered preview appears beside it; "Convert to Markdown" downloads `.md`. Reverse direction is a toggle.
- **Inputs and controls:** direction; Markdown flavour (CommonMark, GFM); attributes (`:toc:`, custom `{attr}` values); include admonitions as GFM alerts or blockquotes.
- **Outputs:** preview HTML, `.md` or `.adoc`, list of constructs that did not convert (for example `include::` directives, complex tables).
- **Advanced options:** `include::` files can be added as extra inputs; section numbering.
- **Validation and edge cases:** unsupported features listed, not silently dropped; nested lists; tables with merged cells fall back to HTML tables in Markdown.
- **Presets and examples:** a short AsciiDoc user guide.
- **Formula or method:** Asciidoctor.js to HTML, then turndown with GFM plugin to Markdown; Markdown to AsciiDoc through a remark-based writer.
- **Privacy note:** local only; draft saved.

### reStructuredText and Markdown Converter (`/restructuredtext-and-markdown-converter/`)

- **Default flow:** paste rST from a Sphinx project; get MyST Markdown or plain GFM; download.
- **Inputs and controls:** direction; target (MyST for Sphinx, GFM); directive handling (keep as MyST fences, convert to blockquote, drop).
- **Outputs:** converted text, a report of directives and roles found (`.. note::`, `:ref:`, `.. toctree::`) and how each was handled.
- **Advanced options:** batch ZIP of a `docs/` folder with file names kept and `.rst` to `.md`.
- **Validation and edge cases:** heading adornment order varies per file, detect it per file; grid tables; substitution definitions; cross references that cannot be resolved without the whole project.
- **Presets and examples:** a Sphinx `index.rst` with a toctree.
- **Formula or method:** a TypeScript rST parser for the common subset, documented as a subset, with tests per construct.
- **Privacy note:** local only.

### BibTeX File Cleaner (`/bibtex-file-cleaner/`)

- **Default flow:** drop a `.bib`; duplicates are found, keys normalised to `authorYEARword`, fields trimmed; download `references-clean.bib` with a change log.
- **Inputs and controls:** key pattern (`author2024word`, `authorYEAR`, keep); field order; remove fields (abstract, file, url when DOI exists); sort by key, year or author; braces for capitalisation protection in titles on or off.
- **Outputs:** clean `.bib`, duplicate report (matched by DOI, then normalised title plus year), change log.
- **Advanced options:** convert LaTeX accents to Unicode or the reverse (`{\"o}` to `ö`) for BibLaTeX with Biber; month as `jan` macro or number.
- **Validation and edge cases:** unbalanced braces reported with entry and line; `@string` macros; `@comment`; non-ASCII author names (including Urdu transliterations) for key generation.
- **Presets and examples:** a thesis `.bib` with 3 duplicates exported from different reference managers.
- **Formula or method:** `@retorquere/bibtex-parser` or equivalent; duplicate title match after lowercasing, removing braces and punctuation.
- **Privacy note:** local only; options saved.

### Pandoc Command Builder (`/pandoc-command-builder/`)

- **Default flow:** pick input format (docx) and output format (markdown); common options appear; copy `pandoc input.docx -o output.md --extract-media=media`.
- **Inputs and controls:** input and output formats from pandoc's list; standalone; table of contents and depth; reference doc; template; citeproc with bibliography and CSL; PDF engine (pdflatex, xelatex, lualatex, wkhtmltopdf, weasyprint); metadata variables; filters.
- **Outputs:** the command for bash, PowerShell (with backtick line breaks) and cmd; a short explanation of each flag.
- **Advanced options:** a defaults file (`defaults.yaml`) version of the same options.
- **Validation and edge cases:** options that do not fit the chosen output are hidden; xelatex is suggested when the document has Urdu, Arabic or Hindi text, with `mainfont` set; file names with spaces quoted per shell.
- **Presets and examples:** "Thesis DOCX to PDF with citations", "README.md to DOCX", "Markdown to EPUB".
- **Formula or method:** flags as documented in the pandoc user guide (check the version the tool targets and show it).
- **Privacy note:** nothing to upload; last choices saved.

### DOCX to PDF (`/docx-to-pdf/`)

- **Default flow:** drop a `.docx`; pages render in a preview; "Save as PDF" opens the print dialog with the page size from the document so text stays selectable.
- **Inputs and controls:** page size (from document, A4, Letter); margins (from document or custom); include comments on or off; font substitution table.
- **Outputs:** PDF via print dialog; "Image PDF" direct download option rendered page by page, labelled as non-selectable text.
- **Advanced options:** embed missing fonts by uploading a font file locally; header and footer on or off.
- **Validation and edge cases:** state clearly that the layout is close to Word but not identical; fonts not on the device are substituted and listed ("Calibri is not installed, Carlito is used"); `.doc` (old binary format) is not supported and says so; tracked changes shown as final text.
- **Presets and examples:** a two-page assignment; a CV with a table layout.
- **Formula or method:** `docx-preview` renders to HTML with page breaks; print CSS with `@page` size; image mode uses html-to-image plus pdf-lib.
- **Privacy note:** the document stays in the tab; nothing saved except options.

### DOCX to Plain Text/Markdown (`/docx-to-plain-text-markdown/`)

- **Default flow:** drop a `.docx`; Markdown appears in a pane with images extracted; download `.md` or a ZIP with `media/`.
- **Inputs and controls:** output (Markdown, plain text, HTML); heading mapping from Word styles; image handling (ZIP folder, inline base64, drop); keep tables as GFM tables or HTML.
- **Outputs:** text, file, ZIP, a list of what was dropped (text boxes, SmartArt, equations).
- **Advanced options:** custom style map (for example Word style "Quote" to blockquote).
- **Validation and edge cases:** merged table cells fall back to HTML; footnotes become Markdown footnotes; lists with restarts; right-to-left paragraphs keep direction marks.
- **Presets and examples:** a thesis chapter with footnotes and figures.
- **Formula or method:** mammoth.js to HTML with a style map, then turndown with GFM plugin.
- **Privacy note:** local only.

### Word Document Metadata and Comments Cleaner (`/word-document-metadata-and-comments-cleaner/`)

- **Default flow:** drop a `.docx`; a report shows author, last modified by, company, comments count, tracked changes count, hidden text and custom properties; "Clean" removes the ticked items; download `<name>-clean.docx`.
- **Inputs and controls:** tickboxes: core properties (author, last modified by, revision), app properties (company, manager, template), comments, tracked changes (accept all or reject all), hidden text, custom XML properties, document variables, embedded thumbnails.
- **Outputs:** cleaned DOCX, before and after report.
- **Advanced options:** set a new author name instead of blank; batch clean many files to ZIP.
- **Validation and edge cases:** accept-all must handle insertions, deletions, moves and formatting changes; password-protected DOCX (encrypted OLE container) cannot be opened and says so; the file must still open in Word, LibreOffice and Google Docs (test fixtures for all three).
- **Presets and examples:** a tender document with internal comments before sending it to a client.
- **Formula or method:** JSZip edit of `docProps/core.xml`, `docProps/app.xml`, `word/comments.xml` and `w:ins`/`w:del` elements in `word/document.xml`, plus relationship and content-type cleanup.
- **Privacy note:** local only; the tool exists for privacy and must never send anything.

### EPUB Reader (`/epub-reader/`)

- **Default flow:** open an EPUB; it opens at the first chapter with a contents panel; reading position is remembered.
- **Inputs and controls:** font size, line height, font (publisher, serif, sans, dyslexia-friendly if a free font is bundled), theme (light, sepia, dark), paginated or scrolled, two-page spread on wide screens.
- **Outputs:** reading, search in book, bookmarks, highlights exportable as Markdown.
- **Advanced options:** page progression right-to-left for Arabic and Urdu books (from `page-progression-direction`); vertical text in Chinese books where the book sets it.
- **Validation and edge cases:** DRM-protected EPUBs cannot be opened and the message says so plainly; EPUB 2 and 3; broken internal links; very large image-heavy books.
- **Presets and examples:** a public domain sample book from the site's own `/samples/`.
- **Formula or method:** epub.js with a custom UI; scripts inside books disabled.
- **Privacy note:** the book is not stored; reading position, bookmarks and highlights per book hash are stored in `fileconvertly:epub-reader:<hash>` with "Forget this book".

### EPUB to PDF Converter (`/epub-to-pdf-converter/`)

- **Default flow:** drop an EPUB; choose A5 and 11 pt; pages render; "Save as PDF" through print with selectable text.
- **Inputs and controls:** page size (A4, A5, 6 x 9 in, custom); font size; margins; include cover; include table of contents page.
- **Outputs:** PDF; image-mode download option with the same non-selectable text warning.
- **Advanced options:** page numbers in footer; chapter starts on a new page.
- **Validation and edge cases:** DRM; fixed-layout EPUBs keep their page size; RTL books.
- **Presets and examples:** "Print at home A4", "Phone-sized A6".
- **Formula or method:** render spine documents in order into a paginated print container with `@page` CSS.
- **Privacy note:** local only.

### EPUB Metadata and Cover Editor (`/epub-metadata-and-cover-editor/`)

- **Default flow:** drop an EPUB; title, author, language, publisher, description, series and cover appear; edit; download a fixed EPUB.
- **Inputs and controls:** all common Dublin Core fields; multiple authors with roles and file-as names; language (BCP 47 code picker); identifiers (ISBN, UUID); series and index (Calibre and EPUB 3 `belongs-to-collection`); cover image replace with crop to 1600 x 2560 px.
- **Outputs:** updated EPUB that passes basic validation; diff of OPF.
- **Advanced options:** set `page-progression-direction`; strip Calibre-specific metadata.
- **Validation and edge cases:** ISBN-10 and ISBN-13 checksum validation; cover manifest item with `properties="cover-image"` for EPUB 3 and `<meta name="cover">` for EPUB 2; `mimetype` must be the first ZIP entry and stored uncompressed.
- **Presets and examples:** fix a book showing "Unknown author" on an e-reader.
- **Formula or method:** JSZip and an OPF XML editor; ISBN checksum per the ISBN standard (test with real ISBN examples).
- **Privacy note:** local only.

### EPUB to Text/HTML Extractor (`/epub-to-text-html-extractor/`)

- **Default flow:** drop an EPUB; plain text of all chapters in reading order appears; copy or download `.txt`.
- **Inputs and controls:** output (plain text, Markdown, single HTML file); chapter separators; include footnotes inline or at end.
- **Outputs:** text, file, word count per chapter.
- **Advanced options:** keep images in a ZIP with Markdown output.
- **Validation and edge cases:** DRM; ruby text in Chinese; RTL text order.
- **Presets and examples:** extracting a public domain novel for a word count.
- **Formula or method:** spine order from the OPF, DOM text extraction with block-level line breaks.
- **Privacy note:** local only.

### Text to EPUB Maker (`/text-to-epub-maker/`)

- **Default flow:** paste text or Markdown, or drop `.txt`/`.md`/`.docx`; chapters are split at headings or at "Chapter" lines; add title, author and cover; download a valid EPUB 3.
- **Inputs and controls:** chapter split rule (Markdown headings, lines matching a pattern, page breaks in DOCX); title; author; language; cover image or generated cover (title on a plain colour); font embedding for Urdu, Arabic or Devanagari.
- **Outputs:** EPUB 3 with navigation document and an EPUB 2 NCX for older readers; preview in the built-in reader.
- **Advanced options:** CSS theme (simple serif, simple sans); right-to-left book setting; scene break symbol.
- **Validation and edge cases:** a single huge chapter warns; images too large are resized to 1600 px long edge; Urdu books need an embedded Nastaliq font with licence that allows embedding (Noto Nastaliq Urdu is OFL).
- **Presets and examples:** a short story in English; an Urdu poetry collection.
- **Formula or method:** EPUB 3.3 structure (mimetype, META-INF/container.xml, OPF, nav.xhtml), built with JSZip; check with EPUBCheck on fixtures in CI.
- **Privacy note:** the manuscript draft autosaves to `fileconvertly:text-to-epub-maker:draft` with clear control.

### Merge EPUB Files (`/merge-epub-files/`)

- **Default flow:** drop two or more EPUBs; order them; set the new title; download one EPUB with each book as a section in the contents.
- **Inputs and controls:** order; new title and author; keep each book's cover as a section image; flatten or nest the contents.
- **Outputs:** merged EPUB.
- **Advanced options:** rename clashing file paths and IDs automatically (always on, reported).
- **Validation and edge cases:** books in different languages; clashing CSS class names scoped per book; DRM books rejected.
- **Presets and examples:** a three-part series combined for one e-reader file.
- **Formula or method:** prefix every manifest item path and ID with `b1-`, `b2-`, rewrite internal links, merge spines and navs.
- **Privacy note:** local only.

### Comic Book Viewer (CBZ/CBR) (`/comic-book-viewer-cbz-cbr/`)

- **Default flow:** open a `.cbz` or `.cbr`; pages show one at a time fitted to the screen; arrow keys and swipe turn pages.
- **Inputs and controls:** fit (width, height, page), single or double page, right-to-left for manga, zoom and pan, thumbnails strip.
- **Outputs:** reading; export a page as an image.
- **Advanced options:** remember last page per file hash.
- **Validation and edge cases:** CBR is RAR: use a WASM unarchiver (check its licence; RAR decompression has licence conditions) or say CBR5 is not supported; pages sorted naturally (`page2` before `page10`); non-image files skipped.
- **Presets and examples:** a sample public domain comic in `/samples/`.
- **Formula or method:** JSZip for CBZ; natural sort; images decoded lazily with `createImageBitmap`.
- **Privacy note:** files are not stored; last page per hash saved in `fileconvertly:comic-viewer:positions`.

### Images to CBZ Builder (`/images-to-cbz-builder/`)

- **Default flow:** drop scanned pages; they sort naturally; add title and series; download a `.cbz` with `ComicInfo.xml`.
- **Inputs and controls:** order; resize to max height (none, 1600, 2048, 2560 px); convert to JPEG quality 80 to 95 or keep; ComicInfo fields (series, number, writer, year, manga yes or no).
- **Outputs:** CBZ file and size.
- **Advanced options:** split double-page spreads into two pages; trim borders.
- **Validation and edge cases:** mixed formats; very large scans.
- **Presets and examples:** scans of a school magazine.
- **Formula or method:** JSZip with STORE compression for images; ComicInfo.xml per the community schema (check version).
- **Privacy note:** local only.

### PDF Margin Cropper for E-Readers (`/pdf-margin-cropper-for-e-readers/`)

- **Default flow:** drop a PDF; white margins are detected across all pages; choose "Kindle Paperwhite 6.8 inch"; download a cropped PDF that fills the screen.
- **Inputs and controls:** device preset (screen size and aspect ratio, editable); auto crop sensitivity; odd and even pages cropped separately for books with gutters; manual crop box; split two-column pages into single columns.
- **Outputs:** cropped PDF, before and after preview on a device-shaped frame.
- **Advanced options:** keep page numbers in crop; landscape split of each page into top and bottom halves for small screens.
- **Validation and edge cases:** scanned PDFs with dark scanner edges; pages with headers far from text; a page with a full-bleed image excluded from auto crop.
- **Presets and examples:** academic paper on a 6 inch reader; scanned textbook. General cropping and margin tools for printing live on PDF Studio (pdfweave.netlify.app) and are linked.
- **Formula or method:** render pages at 50 DPI, find the content bounding box per page, take the union per odd and even set, set CropBox with pdf-lib; device presets use published screen sizes, to be checked before launch.
- **Privacy note:** local only; device preset saved.

### Build order

1. Wizard shell and shared `lib/` (sniffing, ZIP, slugger, front matter codec).
2. DOCX to Plain Text/Markdown, DOCX to PDF (highest demand, shared mammoth/docx-preview code).
3. EPUB Reader, EPUB to PDF, EPUB to Text, EPUB Metadata and Cover Editor (one EPUB core).
4. Markdown TOC Generator, Markdown Linter, front matter codec into Front Matter Editor.
5. PDF Margin Cropper, Comic Book Viewer, Images to CBZ.
6. Word Metadata and Comments Cleaner, Text to EPUB, Merge EPUB.
7. ADR Writer (home, so it ships before the site goes live even though demand is lower), OpenAPI to Markdown, BibTeX Cleaner.
8. AsciiDoc and rST converters, Keep a Changelog Linter, Pandoc Command Builder, Man Page Generator, Doc Comment Generator.

The home route holds ADR Writer because of the current `site.config.ts`. If search data later shows a different tool should be the home tool, move it in a separate change with redirects.

## 4. UI and UX

**Tool groups.** Add `navGroups` to `site.config.ts`:

- Repo docs: ADR Writer, OpenAPI to Markdown, Keep a Changelog Linter, Markdown TOC Generator, Markdown Linter, Doc Comment Generator, Man Page Generator, Markdown Front Matter Editor.
- Markup converters: AsciiDoc, reStructuredText, BibTeX File Cleaner, Pandoc Command Builder.
- Word files: DOCX to PDF, DOCX to Plain Text/Markdown, Word Document Metadata and Comments Cleaner.
- E-books and comics: the six EPUB tools, the two comic tools, PDF Margin Cropper for E-Readers.

**Home page.** The H1 and the ADR Writer wizard sit at the top (it is the home tool). Under it, a "Start from your file" strip: one drop zone that sniffs the file and suggests the right tools ("This is an EPUB: read it, convert to PDF, fix its cover"). Then the four groups as columns of tool rows, the sponsor list, a short "How conversions work in your browser" explainer, two blog posts and the FAQ.

**Tool page anatomy.** Desktop: header; H1 and one-line intro; the wizard as a horizontal step rail (Input, Options, Result) above a single wide work panel; sponsor list in a sticky right column at 1024 px and up. Below the wizard: "How to use" (the same three steps in words), the explainer (what is kept and what is lost in this conversion), FAQ, related tools and a sister-site link.

**Mobile at 360 px.** The step rail becomes a compact "Step 2 of 3: Options" bar with back and next buttons fixed to the bottom of the viewport. Editors use full width with a toggle between "Edit" and "Preview" tabs instead of side-by-side. The sponsor list sits after the wizard, before "How to use".

**States.**

- Empty: step 1 shows the drop zone, a paste area for text tools, and "Load an example" that fills realistic sample content (the Petstore spec, a messy changelog, a public domain EPUB).
- Loading: heavy parsing and rendering run in a worker with "Reading chapter 4 of 31" progress and a Cancel button.
- Errors: plain and specific, with a next step ("This EPUB is DRM-protected. Docs Kit cannot open protected books; use the store's own app.").
- Success: step 3 shows the preview, a "What changed" list (for converters, "Kept: headings, lists, tables. Lost: 2 text boxes"), the download button, and one or two follow-up tools that receive the result without a new upload.

**Accessibility (WCAG 2.2 AA).** The step rail is an ordered list with `aria-current="step"`; finished steps are links. Lint problems are a list linked to editor lines; the editor announces the problem under the cursor. Readers (EPUB, comic) support keyboard paging, a visible focus ring, and announce "Page 12 of 140". All targets at least 24 x 24 px.

**Autosave and reset.** Text tools autosave drafts and settings under `fileconvertly:` keys and show "Saved in this browser" with a "Clear" link. Binary files are never stored.

**Undo.** Editors have normal undo; one-click fixes in linters can be undone as a group ("Undo 12 fixes").

**Shareable URLs.** Pandoc Command Builder and Doc Comment Generator options go in the URL (`?from=docx&to=markdown&toc=1`). No document content ever goes in a URL.

**Print styles.** Man page preview, ADR and the converted Markdown preview print cleanly without the wizard chrome.

**Performance budget.** Under 150 KB gzip JS per tool route on first load. CodeMirror, epub.js, mammoth, docx-preview, Asciidoctor.js, markdownlint and pdf.js load only when their step needs them. LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms.

## 5. Visual identity

**Theme name: "Clean Copy".** Office blue with crisp paper white: the feeling of a fresh, well-formatted document straight out of a good converter. Bright, tidy, confident, with one warm-cool contrast in the teal accent for "done" moments.

**Fonts (2 families).**

| Role | Family | Weights | Notes |
|---|---|---|---|
| Headings, step numbers, tool names | Outfit | 500, 700 | Geometric and friendly; Latin only |
| Body, UI, editor labels | Nunito Sans | 400, 700 | Has Cyrillic, so it carries Russian headings too |

Outfit has only `latin` and `latin-ext`. Russian headings fall back to Nunito Sans 700. Code inside editors uses the system monospace stack (`ui-monospace, "Cascadia Code", Menlo, Consolas, monospace`), not a third web font.

```ts
// apps/fileconvertly/app/layout.tsx
import { Outfit, Nunito_Sans } from "next/font/google";

const heading = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});
const body = Nunito_Sans({
  subsets: ["latin", "latin-ext", "cyrillic", "vietnamese"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});
```

**Colour tokens.** Set `site.theme.accent` to `#2563EB`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | `#2563EB` | `#2563EB` | Primary buttons, active step, links on light |
| `--tk-brand-ink` | `#FFFFFF` | `#FFFFFF` | Text on brand |
| `--tk-accent-2` | `#0F766E` | `#5EC8BC` | Teal for finished steps, "Kept" lists, secondary links |
| `--tk-bg` | `#FFFFFF` | `#0C1424` | Page (paper white, deep office navy) |
| `--tk-surface` | `#F5F8FE` | `#14203A` | Work panel, editors |
| `--tk-ink` | `#111A2E` | `#E8EEF9` | Body text |
| `--tk-muted` | `#55627A` | `#A3B1C9` | Secondary text, line numbers |
| `--tk-border` | `#D8E0EE` | `#2A3A5C` | Hairlines and panel borders |
| `--tk-success` | `#15803D` | `#6EE7A0` | Lint pass, conversion OK |
| `--tk-warning` | `#A16207` | `#FACC6B` | "Lost in conversion" notes |
| `--tk-danger` | `#B91C1C` | `#FCA5A5` | Errors, DRM refusals |
| Link on dark | n/a | `#8FB0FF` | Brand blue is too dark for text on navy |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 17.34:1 | 15.80:1 |
| muted on bg | 6.15:1 | 8.49:1 |
| muted on surface | 5.78:1 | n/a |
| accent-2 on bg | 5.47:1 | 9.17:1 |
| accent-2 on surface | 5.15:1 | 8.06:1 |
| brand-ink on brand | 5.17:1 | 5.17:1 |
| brand as text on bg | 5.17:1 | not used (link colour `#8FB0FF` is 8.61:1) |
| success on bg | 5.02:1 | 11.92:1 |
| warning on bg | 4.92:1 | 12.19:1 |
| danger on bg | 6.47:1 | 9.70:1 |

**Layout: wizard.**

- Header: 60 px, white with a 1 px bottom border; logo mark and "Docs Kit" in Outfit 700 at left; four group links as a text menu in the centre on desktop (a "Tools" button with a full-screen sheet on mobile); language switcher as a select with native names and a theme toggle at right.
- Home: hero is the ADR wizard; then the "Start from your file" drop strip; then four group columns.
- Tool grid: a 960 px centred column; the step rail runs full width of that column with three numbered step cards connected by a line; the work panel below is one card. On wide screens the sponsor list takes a 260 px right column outside the 960 px block.
- Cards: `--tk-surface` panels, 12 px radius, 1 px `--tk-border`, a soft shadow `0 1px 2px rgba(17,26,46,.06)`; buttons 8 px radius, 44 px tall.
- Icons: 2 px stroke outline icons with rounded caps on a 24 px grid, document-shaped where possible (folded corner on file icons).

**Signature detail: the corner swap.** Each step card in the rail has a folded top right corner. When a step is finished, the corner folds over to the left side and turns teal with a small check, the same motion as the logo's two corners swapping places. The active step keeps a blue corner. No other project uses a step rail with folding corners.

**Motion.** Corner fold on step completion (220 ms, ease-in-out, a CSS 3D rotate of a triangle); the work panel slides 12 px horizontally between steps (180 ms); lint problems fade in (120 ms). Under `prefers-reduced-motion: reduce`, the corner changes colour without folding and panels swap instantly.

**How this differs from its sisters.** PDF Studio (pdfweave) is a cream and ribbon-red serif site with a persistent sidebar. Business Document Maker (dockit) is a navy and gold split editor for invoices. Office Letter Generator (letterkit) is a sepia studio with a wax seal. Printables (printkit) is a craft-orange magazine. Docs Kit is the only bright blue, white, geometric-sans site in the category, and the only one that walks every task as a three-step wizard.

**Logo prompt.**

> A flat vector logo mark: two overlapping document sheets, each with a folded top corner, offset diagonally. A curved arrow in office blue (#2563EB) loops from the front sheet's folded corner to the back sheet's corner, showing the two corners swapping places. Front sheet white (#FFFFFF) with a navy outline (#111A2E); back sheet pale blue (#F5F8FE) with the same outline; the arrowhead is teal (#0F766E). Geometric, flat, 2 px stroke at 64 px, rounded joins, no gradients, no shadows, no text. Centred on a square canvas. Must read at 16 px: two sheets and one arrow only.

Negative prompt: no letters, no file-extension labels, no Microsoft Word "W", no cloud, no 3D, no gradients, no glossy effects, no photo texture.

Variants:

- Favicon: one sheet with a blue folded corner and the arrow, on a white rounded square.
- Horizontal lockup: mark at left, "Docs Kit" in Outfit 700 in `#111A2E`.
- Dark mode: sheets `#14203A` and `#0C1424` with `#E8EEF9` outlines; arrow stays `#2563EB` with a `#5EC8BC` head.

Deliverables in `public/brand/`: `logo.svg`, `logo-dark.svg`, `lockup.svg`, `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180 x 180), `og-default.png` (1200 x 630).

## 6. Languages

English stays at the root. Ten more locales live under prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing.** `app/[locale]/...` with `generateStaticParams`; English slugs kept in every locale (`/de/docx-to-pdf/`). No automatic redirect by IP or browser language; a dismissible banner offers the matching locale and remembers the choice in `fileconvertly:locale-banner`.

**Messages.** Typed JSON message files `messages/<locale>.json`, a type generated from `en.json`, English fallback at runtime and a CI check that fails on missing keys. Lint rule descriptions (Markdown Linter, Changelog Linter) are message keys too, so problems read in the visitor's language while rule IDs stay as they are.

**Formatting.** File sizes, word counts and dates through `Intl.NumberFormat` and `Intl.DateTimeFormat`. `ar` offers Arabic-Indic or Latin digits as a setting. `ur` and `hi` use lakh grouping (`en-IN` style) for large word counts where the visitor picks it. Dates written into files (ADR date, changelog dates, EPUB `dc:date`) always stay ISO 8601, whatever the UI locale.

**RTL for `ar` and `ur`.** `dir="rtl"` and logical properties; the step rail runs right to left and the corner fold mirrors. Code editors, roff and Markdown source panes, file names and number inputs stay LTR. The EPUB and comic readers follow the book's own direction, not the UI's.

**Fonts per script.** Arabic: Noto Naskh Arabic. Urdu: Noto Nastaliq Urdu with line height 2.0. Hindi: Noto Sans Devanagari. Chinese: system stack. Russian headings: Nunito Sans. The same Noto fonts are offered for embedding in Text to EPUB and for the Pandoc `mainfont` suggestion.

**Localised content beyond words.**

| Tool | What changes |
|---|---|
| Keep a Changelog Linter | Link to the official Keep a Changelog translation for the locale where one exists; section names (Added, Fixed) stay English because tools parse them |
| EPUB Reader, Comic Book Viewer | Default reading direction right to left for `ar`, `ur`; manga mode suggested for `zh` is not assumed (Chinese comics vary) |
| Text to EPUB Maker | Default language code, embedded font and `page-progression-direction` from locale |
| DOCX to PDF | Font substitution table includes common local fonts (for example Jameel Noori Nastaleeq for `ur`, mapped to Noto Nastaliq Urdu) |
| BibTeX File Cleaner | Accent and transliteration handling examples for `de`, `fr`, `es`, `pt`, `ru` names |
| Pandoc Command Builder | Suggests xelatex and `mainfont` for `ar`, `ur`, `hi`, `ru`, `zh` |
| PDF Margin Cropper | Device presets list the e-readers sold in that market (check availability before launch) |

**Rollout order.**

| Order | Locale | Reason |
|---|---|---|
| 1 | `es` | Big audience for DOCX and EPUB conversion |
| 2 | `pt` | Brazil: strong e-book and student demand |
| 3 | `de` | Strong developer docs and privacy-minded audience |
| 4 | `fr` | Developer and e-book demand in France and francophone Africa |
| 5 | `ru` | Large developer audience; heading font fallback already planned |
| 6 | `id` | Students converting Word files |
| 7 | `hi` | Students and developers in India |
| 8 | `zh` | Large developer audience, system font only |
| 9 | `ar` | RTL e-books, Gulf offices |
| 10 | `ur` | Urdu e-books and student Word files; RTL reader already tested by `ar` |

**SEO per locale.** Native titles, descriptions, H1, intro, steps and FAQ in every locale, written for local search wording (for example "convertir docx a pdf" in `es`, "EPUB in PDF umwandeln" in `de`). hreflang for all 11 locales plus `x-default`; a sitemap per locale linked from a sitemap index.

## 7. Technical SEO

- **Rendering:** static export; each `page.tsx` renders H1, intro, steps, the "what is kept and lost" explainer, FAQ, related links and JSON-LD at build time; the wizard is a client island.
- **URLs:** `trailingSlash: true`, lowercase, canonical on `https://fileconvertlab.netlify.app/...` (never the folder name), one canonical per page.
- **Robots and sitemap:** `robots.txt` allows all and points to the sitemap index; per-locale sitemaps with hreflang alternates and real `lastModified`; coming-soon tools `noindex` and excluded until `ready: true`.
- **Metadata:** Open Graph and Twitter `summary_large_image`; `scripts/fix-export.mjs` makes one OG image per tool: tool name in Outfit on white with the two-corner mark and the step rail drawn in blue.
- **JSON-LD:** `WebSite` and `Organization` (owner as founder) on home; `SoftwareApplication` per tool (`applicationCategory: "DeveloperApplication"` for repo docs and markup tools, `"UtilitiesApplication"` for Word and e-book tools), `offers` price 0, `operatingSystem: "Any (web browser)"`; `BreadcrumbList`; `FAQPage` only where visible; `HowTo` from the three wizard steps.
- **Error pages:** custom 404 with a tool search field and the "Start from your file" drop strip that routes to the right tool.
- **Performance:** `display: "swap"`; preload only Outfit 700; images AVIF or WebP with dimensions; all parsers and renderers loaded dynamically; workers for EPUB, DOCX and PDF parsing.
- **Headers (`netlify.toml`):** keep the existing immutable cache for `/_next/static/*`, add it for `/brand/*` and `/samples/*`; HTML `max-age=0, must-revalidate`. Security: `Content-Security-Policy: default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com; img-src 'self' data: blob: https://www.google-analytics.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self' blob: data:; frame-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'none'` (`blob:` fonts for EPUB embedded fonts, `blob:` frames for sandboxed previews), plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- **Internal links:** each tool links 3 to 5 related tools, its group on home, and a sister site (PDF Margin Cropper to PDF Studio's Crop & Margins, DOCX to PDF to PDF Studio's Compress, the repo docs tools to Developer and Text Utilities at toolvanta-devutils.netlify.app).
- **Monitoring:** Search Console and Bing verification files; Lighthouse CI on home and the five P1 tools with 95+ thresholds; link checker on `out/` in CI; EPUBCheck run on generated EPUB fixtures.

## 8. On-page SEO

Titles end with "Docs Kit" where they fit in 60 characters.

### ADR Writer (`/`)
- Intent: write an architecture decision record from a template.
- Keywords: adr template, architecture decision record template, madr template, adr generator, write an adr.
- Title: `ADR Writer: Architecture Decision Records - Docs Kit`
- Description: `Write an architecture decision record from the Nygard, MADR or Y-statement template and download a numbered Markdown file. Free, runs in your browser.`
- H1: ADR Writer: Architecture Decision Record Template
- Intro: Fill in context, options and the decision, and get a numbered Markdown ADR ready to commit. Pick the classic Nygard layout or MADR.
- Steps: 1. Pick a template. 2. Fill the sections. 3. Download the `.md` file.
- FAQ: What is an ADR? Nygard or MADR, which should I use? How should ADR files be numbered? How do I mark an ADR as superseded? Where do ADRs live in a repo?
- Related: Markdown Linter, Markdown TOC Generator, Keep a Changelog Linter.

### OpenAPI to Markdown Docs Renderer (`/openapi-to-markdown-docs-renderer/`)
- Intent: generate Markdown API docs from an OpenAPI spec.
- Keywords: openapi to markdown, swagger to markdown, generate api docs from openapi, openapi markdown generator.
- Title: `OpenAPI to Markdown API Docs Generator - Docs Kit`
- Description: `Turn an OpenAPI 3 or Swagger 2 file into readable Markdown API docs grouped by tag, with parameters, examples and schemas. Free and nothing is uploaded.`
- H1: OpenAPI to Markdown Docs
- Intro: Paste your OpenAPI file and get Markdown docs you can commit next to your code. Your internal spec stays on your device.
- Steps: 1. Paste or open the spec. 2. Choose grouping and sections. 3. Download Markdown.
- FAQ: Does it support OpenAPI 3.1? Can it resolve external $ref files? Can I split output per tag? Is my private spec uploaded?
- Related: Markdown TOC Generator, Markdown Linter, Pandoc Command Builder.

### Keep a Changelog Linter (`/keep-a-changelog-linter/`)
- Intent: check a CHANGELOG.md format.
- Keywords: keep a changelog format, changelog linter, changelog.md validator, changelog format check.
- Title: `Keep a Changelog Linter and Fixer - Docs Kit`
- Description: `Check your CHANGELOG.md against the Keep a Changelog format and SemVer, see each problem by line, apply safe fixes and download it. Free, in your browser.`
- H1: Keep a Changelog Linter
- Intro: Find dates, versions and sections that break the Keep a Changelog format. Fix them in one click and cut a release entry.
- Steps: 1. Paste the changelog. 2. Review problems. 3. Apply fixes and download.
- FAQ: What does Keep a Changelog require? Does it check SemVer order? Can it add compare links? What is the Unreleased section for?
- Related: Markdown Linter, ADR Writer, Markdown TOC Generator.

### Markdown TOC Generator (`/markdown-toc-generator/`)
- Intent: create a table of contents for a README.
- Keywords: markdown table of contents generator, readme toc, github markdown toc, markdown toc.
- Title: `Markdown Table of Contents Generator - Docs Kit`
- Description: `Make a table of contents for a README or Markdown file with GitHub, GitLab or Bitbucket anchors, choose heading levels, and copy it. Free and private.`
- H1: Markdown TOC Generator
- Intro: Paste Markdown and get a linked table of contents that works on GitHub. Duplicate headings get the right anchors.
- Steps: 1. Paste your Markdown. 2. Pick levels and style. 3. Copy or insert.
- FAQ: Why do my anchor links not work on GitLab? How are duplicate headings handled? Can it update an existing TOC? Does it skip code blocks?
- Related: Markdown Linter, Markdown Front Matter Editor, ADR Writer.

### Markdown Linter (`/markdown-linter/`)
- Intent: check Markdown style.
- Keywords: markdown linter online, markdownlint online, markdown checker, lint markdown.
- Title: `Markdown Linter Online, markdownlint Rules - Docs Kit`
- Description: `Lint Markdown with the same rules as markdownlint, see problems by line, fix the safe ones automatically and export your config. Free, runs in your browser.`
- H1: Markdown Linter
- Intro: Check headings, lists, spacing and line length with markdownlint rules. Fix what can be fixed safely in one click.
- Steps: 1. Paste Markdown. 2. Pick rules. 3. Fix and download.
- FAQ: Are these the same rules as the VS Code extension? Can I import my .markdownlint.json? What does MD013 mean? Which fixes are safe?
- Related: Markdown TOC Generator, Keep a Changelog Linter, Markdown Front Matter Editor.

### Doc Comment Generator (`/doc-comment-generator/`)
- Intent: create a doc comment skeleton.
- Keywords: jsdoc generator, docstring generator, javadoc generator, generate doc comments.
- Title: `Doc Comment Generator: JSDoc, Docstring - Docs Kit`
- Description: `Paste a function signature and get a JSDoc, Javadoc, rustdoc, C# or Python docstring skeleton with every parameter and return value. Free, in your browser.`
- H1: Doc Comment Generator
- Intro: Turn a function signature into a doc comment with all parameters listed. Fill in the descriptions and paste it back.
- Steps: 1. Paste a signature. 2. Pick the language and style. 3. Copy.
- FAQ: Which docstring style should I use in Python? Does it handle destructured parameters? Can it add @throws? Does it read whole files?
- Related: Man Page Generator, Markdown Linter, OpenAPI to Markdown.

### Man Page Generator (`/man-page-generator/`)
- Intent: write a man page without learning roff.
- Keywords: man page generator, create man page, roff man page template, markdown to man page.
- Title: `Man Page Generator, Form or Markdown to roff - Docs Kit`
- Description: `Create a man page for your command-line tool from a simple form or Markdown, preview it like a terminal and download the roff file. Free, in your browser.`
- H1: Man Page Generator
- Intro: Fill in name, synopsis and options and get a proper `.1` man page. Preview it as it will look in a terminal.
- Steps: 1. Fill the form or import Markdown. 2. Preview. 3. Download.
- FAQ: Which section should my man page use? Where do I install the file? What is the difference between man and mdoc? Why are hyphens escaped?
- Related: Doc Comment Generator, Pandoc Command Builder, Markdown Linter.

### Markdown Front Matter Editor (`/markdown-front-matter-editor/`)
- Intent: edit or convert front matter.
- Keywords: front matter editor, yaml to toml front matter, hugo front matter, convert front matter.
- Title: `Front Matter Editor: YAML, TOML, JSON - Docs Kit`
- Description: `Edit Markdown front matter as a form and convert it between YAML, TOML and JSON, for one file or many at once. Works for Hugo, Jekyll and Astro. Free.`
- H1: Markdown Front Matter Editor
- Intro: Edit front matter fields without breaking the syntax. Convert between YAML, TOML and JSON, or change a key across many files.
- Steps: 1. Paste or drop files. 2. Edit fields or pick the format. 3. Download.
- FAQ: Why did my date change format? Can I change one key in 200 posts? Does it keep comments? Which format does Hugo prefer?
- Related: Markdown Linter, Markdown TOC Generator, AsciiDoc Converter.

### AsciiDoc Previewer and Markdown Converter (`/asciidoc-previewer-and-markdown-converter/`)
- Intent: preview AsciiDoc or convert it.
- Keywords: asciidoc to markdown, asciidoc previewer online, markdown to asciidoc, adoc viewer.
- Title: `AsciiDoc Preview and AsciiDoc to Markdown - Docs Kit`
- Description: `Preview AsciiDoc as you type and convert it to Markdown or back, with a clear list of anything that did not convert. Free and runs in your browser.`
- H1: AsciiDoc Previewer and Markdown Converter
- Intro: See rendered AsciiDoc next to the source. Convert to Markdown and get a list of what needs a manual fix.
- Steps: 1. Paste AsciiDoc or Markdown. 2. Pick direction and flavour. 3. Download.
- FAQ: Are admonitions kept? What happens to include directives? Do tables convert? Which Markdown flavour should I pick?
- Related: reStructuredText Converter, Pandoc Command Builder, Markdown Linter.

### reStructuredText and Markdown Converter (`/restructuredtext-and-markdown-converter/`)
- Intent: move docs between rST and Markdown.
- Keywords: rst to markdown, restructuredtext to markdown, markdown to rst, sphinx myst convert.
- Title: `reStructuredText to Markdown Converter - Docs Kit`
- Description: `Convert reStructuredText to MyST or GitHub Markdown and back, with a report of every Sphinx directive and role found. Batch convert a docs folder. Free.`
- H1: reStructuredText and Markdown Converter
- Intro: Move Sphinx docs to Markdown, or Markdown into rST. Every directive is listed with how it was handled.
- Steps: 1. Paste rST or drop a folder. 2. Pick MyST or GFM. 3. Download.
- FAQ: What is MyST? Will toctree work after conversion? Are grid tables supported? Can I convert a whole docs folder?
- Related: AsciiDoc Converter, Pandoc Command Builder, Markdown TOC Generator.

### BibTeX File Cleaner (`/bibtex-file-cleaner/`)
- Intent: tidy a .bib file.
- Keywords: bibtex cleaner, remove duplicate bibtex entries, clean bib file, bibtex formatter.
- Title: `BibTeX Cleaner: Fix Keys and Duplicates - Docs Kit`
- Description: `Clean a .bib file: find duplicate entries by DOI and title, normalise citation keys, trim fields and sort, with a change log. Free and runs in your browser.`
- H1: BibTeX File Cleaner
- Intro: Fix the references file before you submit. Duplicates, messy keys and stray fields are found and cleaned.
- Steps: 1. Drop the .bib. 2. Pick key pattern and fields. 3. Download the clean file.
- FAQ: Will changing keys break my \cite commands? How are duplicates found? Should I keep the abstract field? BibTeX or BibLaTeX?
- Related: Pandoc Command Builder, DOCX to Markdown, reStructuredText Converter.

### Pandoc Command Builder (`/pandoc-command-builder/`)
- Intent: get the right pandoc command.
- Keywords: pandoc command generator, pandoc docx to markdown, pandoc markdown to pdf, pandoc options.
- Title: `Pandoc Command Builder for Any Format - Docs Kit`
- Description: `Pick input and output formats and options to get a working pandoc command for bash, PowerShell or cmd, with each flag explained. Free and in your browser.`
- H1: Pandoc Command Builder
- Intro: Choose formats and options and copy a pandoc command that works. Every flag is explained.
- Steps: 1. Pick input and output. 2. Tick options. 3. Copy for your shell.
- FAQ: Which PDF engine should I use? How do I add citations? Why does Urdu text fail in PDF? What is a defaults file?
- Related: DOCX to Markdown, BibTeX File Cleaner, Man Page Generator.

### DOCX to PDF (`/docx-to-pdf/`)
- Intent: convert Word to PDF without Word.
- Keywords: docx to pdf, word to pdf without word, convert docx to pdf offline, word to pdf free.
- Title: `DOCX to PDF Without Word or Uploading - Docs Kit`
- Description: `Convert a Word .docx file to PDF in your browser with a page preview first, and see which fonts were swapped. No upload, no Word needed. Free to use.`
- H1: DOCX to PDF
- Intro: Open a Word file, check the pages, and save a PDF without installing Word. Missing fonts are listed so there are no surprises.
- Steps: 1. Drop the .docx. 2. Check the preview and page size. 3. Save as PDF.
- FAQ: Will it look exactly like Word? Why is a different font used? Can it convert old .doc files? Is the text selectable?
- Related: DOCX to Markdown, Word Metadata Cleaner, EPUB to PDF.

### DOCX to Plain Text/Markdown (`/docx-to-plain-text-markdown/`)
- Intent: get text or Markdown out of Word.
- Keywords: docx to markdown, word to markdown, docx to text, extract text from word.
- Title: `DOCX to Markdown or Plain Text - Docs Kit`
- Description: `Turn a Word file into clean Markdown, plain text or HTML with headings, lists, tables, footnotes and images kept. Free, private, runs in your browser.`
- H1: DOCX to Plain Text or Markdown
- Intro: Get the words out of a Word file with structure kept. Images come along in a ZIP.
- Steps: 1. Drop the .docx. 2. Pick Markdown, text or HTML. 3. Copy or download.
- FAQ: Are footnotes kept? What happens to text boxes? Can I map Word styles? Do tables survive?
- Related: DOCX to PDF, Pandoc Command Builder, Text to EPUB.

### Word Document Metadata and Comments Cleaner (`/word-document-metadata-and-comments-cleaner/`)
- Intent: remove hidden data before sending a DOCX.
- Keywords: remove metadata from word document, remove comments from docx, accept all tracked changes, docx author remove.
- Title: `Remove Word Metadata, Comments and Changes - Docs Kit`
- Description: `See and remove author names, comments, tracked changes and hidden data from a Word file before you send it. The file never leaves your browser. Free.`
- H1: Word Document Metadata and Comments Cleaner
- Intro: Word files carry names, comments and old edits. See what is inside and remove it before the file goes out.
- Steps: 1. Drop the .docx. 2. Tick what to remove. 3. Download the clean copy.
- FAQ: What hidden data is in a Word file? Will accepting changes alter my text? Does the file still open in Word? Can I clean many files?
- Related: DOCX to PDF, DOCX to Markdown, EPUB Metadata Editor.

### EPUB Reader (`/epub-reader/`)
- Intent: read an EPUB in a browser.
- Keywords: epub reader online, open epub file, read epub in browser, epub viewer.
- Title: `EPUB Reader Online, No App Needed - Docs Kit`
- Description: `Read EPUB books in your browser with adjustable fonts, dark mode, search, bookmarks and remembered position. The book is never uploaded. Free to use.`
- H1: EPUB Reader
- Intro: Open an EPUB and start reading, no app needed. Your place and bookmarks are kept on this device.
- Steps: 1. Open the EPUB. 2. Set font and theme. 3. Read.
- FAQ: Can it open Kindle books? Why will my book not open? Does it remember my page? Does it work offline?
- Related: EPUB to PDF, EPUB to Text, Comic Book Viewer.

### EPUB to PDF Converter (`/epub-to-pdf-converter/`)
- Intent: convert an EPUB to PDF.
- Keywords: epub to pdf, convert epub to pdf, epub to pdf a5, print epub.
- Title: `EPUB to PDF Converter With Page Size - Docs Kit`
- Description: `Convert an EPUB to a PDF with your page size, font size and margins, with the cover and contents kept. Runs in your browser, nothing uploaded. Free.`
- H1: EPUB to PDF Converter
- Intro: Turn an e-book into a PDF to print or read anywhere. Choose page size and font so it reads well.
- Steps: 1. Drop the EPUB. 2. Pick page size and font. 3. Save as PDF.
- FAQ: What page size should I choose? Can it convert DRM books? Are links kept? Is text selectable?
- Related: EPUB Reader, PDF Margin Cropper, EPUB to Text.

### EPUB Metadata and Cover Editor (`/epub-metadata-and-cover-editor/`)
- Intent: fix book title, author or cover.
- Keywords: edit epub metadata, change epub cover, epub author fix, epub metadata editor online.
- Title: `EPUB Metadata and Cover Editor - Docs Kit`
- Description: `Fix an EPUB's title, author, language, series and cover image in your browser so it shows correctly on e-readers. Free, private and nothing is uploaded.`
- H1: EPUB Metadata and Cover Editor
- Intro: Fix books that show "Unknown author" or the wrong cover. Edit the details and download a corrected EPUB.
- Steps: 1. Drop the EPUB. 2. Edit fields and cover. 3. Download.
- FAQ: Why does my e-reader still show the old cover? What size should a cover be? Can I add a series number? Does it check ISBNs?
- Related: EPUB Reader, Text to EPUB, Merge EPUB.

### EPUB to Text/HTML Extractor (`/epub-to-text-html-extractor/`)
- Intent: get the plain text from an EPUB.
- Keywords: epub to text, epub to txt, extract text from epub, epub to html.
- Title: `EPUB to Text, Markdown or HTML - Docs Kit`
- Description: `Extract the full text of an EPUB in reading order as plain text, Markdown or one HTML file, with word counts per chapter. Free, runs in your browser.`
- H1: EPUB to Text and HTML
- Intro: Pull the text out of an e-book in the right order. Get a word count for each chapter.
- Steps: 1. Drop the EPUB. 2. Pick text, Markdown or HTML. 3. Copy or download.
- FAQ: Are footnotes kept? Can I keep the images? Why is chapter order wrong in other tools? Does it work with DRM books?
- Related: EPUB Reader, Text to EPUB, DOCX to Markdown.

### Text to EPUB Maker (`/text-to-epub-maker/`)
- Intent: create an EPUB from text.
- Keywords: text to epub, make epub, create epub online, markdown to epub, docx to epub.
- Title: `Text to EPUB Maker With Cover and Chapters - Docs Kit`
- Description: `Turn text, Markdown or a Word file into a valid EPUB 3 with chapters, a cover and contents. Urdu and Arabic books supported. Free and in your browser.`
- H1: Text to EPUB Maker
- Intro: Paste your story or open a document and get a proper e-book. Chapters are split for you and a cover is added.
- Steps: 1. Add text or a file. 2. Set title, author and cover. 3. Download the EPUB.
- FAQ: Will it work on Kindle? How are chapters split? Can I write an Urdu book? Is the EPUB valid?
- Related: EPUB Metadata Editor, EPUB Reader, DOCX to Markdown.

### Merge EPUB Files (`/merge-epub-files/`)
- Intent: combine EPUBs into one.
- Keywords: merge epub, combine epub files, join epub books.
- Title: `Merge EPUB Files Into One Book - Docs Kit`
- Description: `Combine two or more EPUB books into one file with a shared contents list, your own title and each book as a section. Runs in your browser. Free.`
- H1: Merge EPUB Files
- Intro: Join a series into one e-book. Each book becomes a section in the new contents.
- Steps: 1. Drop the EPUBs. 2. Set order and title. 3. Download.
- FAQ: Will styles clash? Can I merge books in different languages? Are covers kept? Is there a limit?
- Related: Text to EPUB, EPUB Metadata Editor, EPUB Reader.

### Comic Book Viewer (CBZ/CBR) (`/comic-book-viewer-cbz-cbr/`)
- Intent: read comic archives in a browser.
- Keywords: cbz reader online, cbr viewer, open cbz file, comic book reader browser.
- Title: `CBZ and CBR Comic Reader Online - Docs Kit`
- Description: `Read CBZ and CBR comic files in your browser with fit to screen, double pages and right-to-left manga mode. Nothing is uploaded and no app is needed. Free.`
- H1: Comic Book Viewer (CBZ and CBR)
- Intro: Open a comic archive and read page by page. Manga mode turns pages right to left.
- Steps: 1. Open the CBZ or CBR. 2. Pick fit and page mode. 3. Read.
- FAQ: What is a CBZ file? Why will my CBR not open? Can I read manga right to left? Does it remember my page?
- Related: Images to CBZ, EPUB Reader, PDF Margin Cropper.

### Images to CBZ Builder (`/images-to-cbz-builder/`)
- Intent: pack images into a CBZ.
- Keywords: images to cbz, make cbz, create cbz file, jpg to cbz.
- Title: `Images to CBZ: Make a Comic File - Docs Kit`
- Description: `Pack scanned pages into a CBZ comic file in natural page order, with optional resizing and ComicInfo.xml details for comic apps. Free and in your browser.`
- H1: Images to CBZ Builder
- Intro: Put your page images in order and get one CBZ file comic apps can read. Add series and issue details.
- Steps: 1. Drop images. 2. Check order and details. 3. Download the CBZ.
- FAQ: What is ComicInfo.xml? Should I resize pages? Why is page 10 before page 2 elsewhere? Can I split spreads?
- Related: Comic Book Viewer, Text to EPUB, PDF Margin Cropper.

### PDF Margin Cropper for E-Readers (`/pdf-margin-cropper-for-e-readers/`)
- Intent: make a PDF readable on a small e-reader.
- Keywords: crop pdf for kindle, pdf margins e-reader, make pdf readable on kindle, crop pdf margins.
- Title: `Crop PDF Margins for Kindle and E-Readers - Docs Kit`
- Description: `Remove wide white margins from a PDF so text fills your Kindle or e-reader screen, with odd and even pages cropped separately. Free, in your browser.`
- H1: PDF Margin Cropper for E-Readers
- Intro: Wide margins make PDFs tiny on a 6 inch screen. Crop them away and the text gets bigger.
- Steps: 1. Drop the PDF. 2. Pick your device and check crops. 3. Download.
- FAQ: Why is my PDF so small on Kindle? Can it split two-column papers? Will page numbers be cut? Does it work for scans?
- Related: EPUB to PDF, Comic Book Viewer, DOCX to PDF.

### Site pages

| Page | Title | Description |
|---|---|---|
| Home | `Docs Kit: Docs, Word and E-book Tools in Browser` | `24 free tools to write ADRs, lint Markdown, convert Word, AsciiDoc and rST, and read or fix EPUB and comic files, all in your browser with no upload.` |
| About | `About Docs Kit and Who Builds It` | `Who builds Docs Kit, why it converts documents in your browser instead of on a server, and what it can and cannot convert. Contact and profile links.` |
| Contact | `Contact Docs Kit` | `Email the person behind Docs Kit with a broken conversion, a format request or a privacy question. No form, just an email address and profile links.` |
| Privacy | `Privacy Policy - Docs Kit` | `How Docs Kit keeps your documents on your device, which settings and drafts are saved in your browser, how analytics consent works and how to opt out.` |
| Cookies | `Cookie and Storage Policy - Docs Kit` | `The cookies and localStorage keys Docs Kit uses, including saved drafts and reading positions, what each one does, how long it lasts and how to clear it.` |
| Sponsors | `Sponsor Docs Kit` | `Show your brand beside 24 tools used by developers, technical writers, students and e-book readers. Sponsor slots, listing rules and how to get in touch.` |

### Blog post outlines

**1. `/blog/move-sphinx-docs-from-rst-to-markdown/`**
- Angle: a maintainer moving a small Sphinx project to MyST Markdown without breaking the build, from someone who did it on a real repo.
- Sections: why MyST keeps Sphinx working; inventory of directives with the converter's report; batch converting `docs/`; fixing toctree and cross references by hand; running the build and the link checker; common mistakes (heading adornment order, grid tables, substitutions); FAQ.
- Links to: reStructuredText and Markdown Converter, Markdown Linter, Markdown TOC Generator, Pandoc Command Builder; sister: devutils from the catalog.
- Verify first: run the full conversion on a public sample Sphinx project and record which constructs needed manual work; check current MyST-Parser docs for directive syntax.

**2. `/blog/read-pdf-papers-on-a-kindle/`**
- Angle: a student with a 6 inch e-reader trying to read two-column research papers and scanned chapters.
- Sections: why PDFs shrink on small screens; cropping odd and even pages; splitting two-column pages; when converting to EPUB is better; sending the file to the device; common mistakes (cropping page numbers away, cropping a full-bleed figure, using a scan with skew); FAQ.
- Links to: PDF Margin Cropper, EPUB to PDF, Text to EPUB Maker; sister: PDF Studio's Crop & Margins and Compress.
- Verify first: test on at least two real e-readers and record the screen sizes and the before and after font size; check each device maker's current transfer method.

## 9. Quality bar: not vibe coded

**Writing.**

- No em or en dashes anywhere, including the current `site.config.ts` description, which must be rewritten.
- No banned phrases from `docs/PROJECT_RULES.md`. No "convert anything to anything" claims.
- Tool descriptions are rewritten from the current "I want..." user-story lines into plain result statements for the page, keeping the job in the user's words in the intro.
- Every converter page has a "What is kept, what is lost" box written from real test results, not guesses.
- Examples are concrete: a Sphinx `index.rst`, a thesis `.bib` from a LUMS or NUST student's reference manager export, a Word CV, a public domain novel, a scanned school magazine for a CBZ.
- No fake ratings, user counts or testimonials.

**Design.**

- No gradient hero, no illustration of a robot converting files, no emoji icons, no lorem ipsum.
- No default component-library look: the step rail, corner fold, editor chrome and buttons are designed for this site.
- 8 px spacing scale (8, 16, 24, 32, 48, 64) with 4 px only for icon gaps.
- Every step 1 has a real example; every step 3 has a real "what changed" list.

**Code.**

- TypeScript strict; typed worker messages.
- Pure functions in `lib/` with tests from real files: GitHub slugger cases (duplicates, emoji, Urdu), SemVer ordering, ISBN-10 and ISBN-13 checksums, BibTeX duplicate matching, front matter round trips, roff escaping, EPUB container structure, natural sort.
- Fixture files in `lib/__fixtures__/` (a small EPUB 2, EPUB 3, DOCX with comments and tracked changes, CBZ) that the tests open.
- No dead code or commented-out blocks; placeholder text removed as tools ship.
- `scripts/check-bundle.mjs` and `scripts/check-dashes.mjs` pass.

**Accuracy.**

- Each format rule cites its source in a code comment (EPUB 3.3 spec, Keep a Changelog 1.1.0, SemVer 2.0.0, man(7), ISBN standard, OOXML part names).
- Versions of external formats and libraries that affect output (MADR template version, pandoc version targeted, ComicInfo schema version, e-reader screen presets) live in `lib/data/versions.ts` with a "last checked" date shown on the relevant pages.

## 10. Definition of done

- [ ] All 24 tools built to the section 3 specs and set to `ready: true` one at a time.
- [ ] `navGroups` added to `site.config.ts` with the four groups from section 4.
- [ ] Shared `lib/` helpers and fixtures with unit tests; EPUBCheck passes on generated EPUBs in CI.
- [ ] English plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh` with native SEO text; missing keys fail CI.
- [ ] RTL checked in `ar` and `ur` for the step rail, readers and editors.
- [ ] Titles and descriptions from section 8 in place and length-checked.
- [ ] Canonicals, OG tags and sitemaps use fileconvertlab.netlify.app, not the folder name.
- [ ] Sitemaps per locale with hreflang and `x-default`; coming-soon tools `noindex`.
- [ ] JSON-LD validates (`WebSite`, `Organization`, `SoftwareApplication`, `BreadcrumbList`, `FAQPage`, `HowTo`).
- [ ] OG image per tool generated.
- [ ] Outfit and Nunito Sans in `layout.tsx`; tokens from section 5; `site.theme.accent` is `#2563EB`.
- [ ] Wizard layout and corner-swap detail built; logo files in `public/brand/`.
- [ ] Keyboard-only and screen reader pass on the wizard, the EPUB reader and the Markdown Linter.
- [ ] Bundle check under 150 KB gzip per route.
- [ ] Lighthouse 95+ in all four categories on home and the P1 tools.
- [ ] Privacy, cookie (every `fileconvertly:` key listed), terms, disclaimer, about, contact and sponsors pages; sponsor list beside every tool.
- [ ] Two blog posts from section 8 published after their checks.
- [ ] Security and cache headers in `netlify.toml`; deployed to https://fileconvertlab.netlify.app; Search Console and Bing verified.
