# Scrape Content Cloudflare Worker

This Cloudflare Worker scrapes web content using Mozilla's Readability library.

## Setup

1. Install dependencies: `npm install`
2. Develop locally: `npm run dev`
3. Deploy: `npm run deploy`

## Usage

Send a GET request to the worker URL with a `url` parameter:

`https://your-worker-url.workers.dev/?url=https://example.com`

The response will be a JSON object containing the extracted article content.

## Dependencies

- @mozilla/readability: For content extraction
- happy-dom: DOM implementation for Cloudflare Workers