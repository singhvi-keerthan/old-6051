import { Hono } from 'hono';

// This site has moved to https://keerthansinghvi.in
//
// Every request gets a permanent 301 at the server layer (no HTML is served):
//   /            -> https://keerthansinghvi.in/
//   /about       -> https://keerthansinghvi.in/about
//   anything else -> https://keerthansinghvi.in/   (the old site was a single page)
// The query string is always preserved.
const NEW_ORIGIN = 'https://keerthansinghvi.in';

const app = new Hono();

app.all('*', (c) => {
	const url = new URL(c.req.url);
	const path = url.pathname.replace(/\/+$/, '');
	const target = path === '/about' ? '/about' : '/';
	return c.redirect(`${NEW_ORIGIN}${target}${url.search}`, 301);
});

export default app;
