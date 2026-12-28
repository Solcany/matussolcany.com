import { projects } from '#lib/content.ts';
import { nav, site } from '#lib/site.ts';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	const paths = [...nav.map(({ href }) => href), ...projects.map(({ href }) => href)];
	const urls = paths.map((path) => `\t<url><loc>${site.url}${path}</loc></url>`).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
