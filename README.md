# Ultra-Fast PDF to JSON Parser (Node.js)

A lightweight Node.js client for the **Ultra-Fast PDF to JSON API**.  
Extracts text, metadata, and exact bounding boxes from PDFs in milliseconds.

## Installation

```bash
npm install fast-pdf-parser
```

## Usage

```javascript
import { parsePdf } from 'fast-pdf-parser';

try {
  const result = await parsePdf('./invoice.pdf', 'YOUR_RAPIDAPI_KEY');
  console.log(result);
} catch (err) {
  console.error(err);
}
```

## Why not pdf-parse or custom parsing?

Local Node.js parsers often struggle with:
- **Complex layouts**: Tables and multi-column text are often scrambled.
- **Malformed files**: Many PDFs explicitly crash basic parsers.
- **Performance**: Processing large files blocks the event loop.

This client offloads parsing to a high-performance Rust engine (via RapidAPI) that handles edge cases gracefully.

## Requirements

- Node.js (ES Modules supported)
- An API Key (Free tier available on [RapidAPI](https://rapidapi.com/nathanffm/api/ultra-fast-pdf-to-json-bounding-boxes))
