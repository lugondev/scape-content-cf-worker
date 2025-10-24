import { Readability } from '@mozilla/readability';
import { DOMParser } from 'linkedom';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const targetUrl = url.searchParams.get('url');

    if (!targetUrl) {
      return new Response('Missing url parameter', { status: 400 });
    }

    try {
      const response = await fetch(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; Cloudflare Worker Scraper/1.0)'
        }
      });

      if (!response.ok) {
        return new Response(`Failed to fetch: ${response.status} ${response.statusText}`, { status: response.status });
      }

      const html = await response.text();

      const document = new DOMParser().parseFromString(html, 'text/html');

      const reader = new Readability(document);
      const article = reader.parse();

      if (!article) {
        return new Response('Failed to extract content', { status: 500 });
      }

      return new Response(JSON.stringify(article), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      return new Response(`Error: ${error.message}`, { status: 500 });
    }
  }
};