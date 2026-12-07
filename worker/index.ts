/**
 * Cloudflare Worker for the portfolio.
 *
 * Static files (the React build in dist/) are served by Cloudflare's asset handling, configured in
 * wrangler.jsonc. This script runs for page requests and /api/*:
 * - POST /api/contact validates a contact form message and emails it to the site owner through
 *   Resend (https://resend.com)
 * - pages the app doesn't have still get the app (which shows its "wandered off the path" page),
 *   but with a 404 status, so search engines don't index them
 */

import {
  getAboutPageUrl,
  getCommunityPageUrl,
  getContactPageUrl,
  getExperiencePageUrl,
  getHomePageUrl,
  getProjectsPageUrl,
  getSkillsPageUrl,
} from '../src/routing/routingConstants/AppUrls';

interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  message: string;
}

// the routes in src/App.tsx; any other page is a 404
const PAGE_ROUTES = new Set([
  getHomePageUrl(),
  getAboutPageUrl(),
  getSkillsPageUrl(),
  getProjectsPageUrl(),
  getExperiencePageUrl(),
  getCommunityPageUrl(),
  getContactPageUrl(),
]);

// React Router treats /about/ like /about
const normalisePath = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

// must match the options of the topic select in src/pages/contactPage/ContactPage.tsx
const TOPICS = ['A job opportunity', 'A speaking invite', 'A collaboration', 'Just saying hi'];

const LIMITS = { name: 100, email: 254, message: 5000 };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

// keeps header-like fields (subject, names) on one line
const singleLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const readString = (data: Record<string, unknown>, key: string) =>
  typeof data[key] === 'string' ? (data[key] as string).trim() : '';

const validate = (data: Record<string, unknown>): ContactMessage | string => {
  const message: ContactMessage = {
    name: singleLine(readString(data, 'name')),
    email: readString(data, 'email'),
    topic: readString(data, 'topic'),
    message: readString(data, 'message'),
  };

  if (!message.name || message.name.length > LIMITS.name) return 'Please check your name.';
  if (message.email.length > LIMITS.email || !EMAIL_PATTERN.test(message.email)) {
    return 'Please check your email address.';
  }
  if (!TOPICS.includes(message.topic)) return 'Please pick a topic.';
  if (message.message.length < 10 || message.message.length > LIMITS.message) {
    return 'Please check your message.';
  }
  return message;
};

// a browser always sends Origin on a POST; refuse forms posted from other sites
const isSameOrigin = (request: Request) => {
  const origin = request.headers.get('Origin');
  return !origin || new URL(origin).host === new URL(request.url).host;
};

const handleContact = async (request: Request, env: Env) => {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }
  if (!isSameOrigin(request)) {
    return json({ error: 'Forbidden' }, 403);
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    console.error('Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL');
    return json({ error: 'The contact form is not set up yet.' }, 503);
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }
  if (!data || typeof data !== 'object') {
    return json({ error: 'Invalid request body.' }, 400);
  }

  // the hidden honeypot field is only ever filled in by bots: pretend it worked and drop it
  if (readString(data, 'bot-field')) {
    return json({ ok: true });
  }

  const result = validate(data);
  if (typeof result === 'string') {
    return json({ error: result }, 400);
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: result.email,
      subject: `Portfolio: ${result.topic} from ${result.name}`,
      text: [
        `Name: ${result.name}`,
        `Email: ${result.email}`,
        `Topic: ${result.topic}`,
        '',
        result.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    console.error('Resend rejected the message', response.status, await response.text());
    return json({ error: 'The message could not be sent.' }, 502);
  }
  return json({ ok: true });
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') {
      return handleContact(request, env);
    }
    if (pathname.startsWith('/api/')) {
      return json({ error: 'Not found' }, 404);
    }

    const response = await env.ASSETS.fetch(request);
    if (PAGE_ROUTES.has(normalisePath(pathname))) {
      return response;
    }

    // for a path that isn't a file, the asset handler answers with index.html (the app); keep the
    // page, which shows the app's not-found screen, but say "404" so it isn't treated as real
    const isAppFallback =
      response.status === 200 && response.headers.get('Content-Type')?.includes('text/html');
    if (!isAppFallback) {
      return response;
    }
    const headers = new Headers(response.headers);
    headers.set('Cache-Control', 'no-store');
    return new Response(response.body, { status: 404, statusText: 'Not Found', headers });
  },
} satisfies ExportedHandler<Env>;
