<script lang="ts">
	import '../app.css';
	import css from '../app.css?raw';
	import { page } from '$app/state';
	import { EmailLink, FooterItem, Lightbox, Logo, Nav, NavLink, SiteFooter, SiteHeader, SiteTitle } from '#lib';
	import { errorTitle } from '#lib/errors.ts';
	import { nav, site } from '#lib/site.ts';

	let { children } = $props();

	const year = new Date().getFullYear();
	const heading = $derived(page.error ? errorTitle(page.status, page.error.message) : page.data.title);
	const title = $derived(heading ? `${heading} – ${site.title}` : site.title);
	const description = $derived(page.data.description ?? site.description);
	const paper = (block: string) =>
		css.slice(css.indexOf(block)).split('}')[0].match(/--color-paper:\s*([^;]+);/)?.[1].trim();
	const themeColors = { light: paper('@theme {'), dark: paper(':root.dark {') };
	const notFound = $derived(Boolean(page.error) || page.route.id === '/404');
	const canonical = $derived(notFound ? null : `${site.url}${page.url.pathname}`);
	const type = $derived(page.route.id === '/projects/[slug]' ? 'article' : 'website');
	const person = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.author,
		url: site.url,
		jobTitle: site.jobTitle,
		worksFor: { '@type': 'CollegeOrUniversity', name: site.employer },
		sameAs: site.links
	}).replaceAll('<', '\\u003c');
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="theme-color" content={themeColors.light} media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content={themeColors.dark} media="(prefers-color-scheme: dark)" />
	<meta name="description" content={description} />
	<meta name="author" content={site.author} />
	{#if canonical}
		<link rel="canonical" href={canonical} />
		<meta property="og:url" content={canonical} />
	{/if}
	{#if notFound}
		<meta name="robots" content="noindex" />
	{/if}
	<meta property="og:site_name" content={site.title} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:title" content={title} />
	<meta property="og:type" content={type} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content="{site.url}{site.image.src}" />
	<meta property="og:image:width" content={String(site.image.width)} />
	<meta property="og:image:height" content={String(site.image.height)} />
	<meta property="og:image:alt" content={site.imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	{#if page.route.id === '/'}
		{@html `<script type="application/ld+json">${person}</script>`}
	{/if}
</svelte:head>

<SiteHeader>
	<SiteTitle href={nav[0].href}>{site.title}</SiteTitle>
	<Nav>
		{#each nav as item (item.href)}
			<NavLink href={item.href} active={item.routes.includes(page.route.id ?? '')}>{item.name}</NavLink>
		{/each}
	</Nav>
</SiteHeader>

{@render children()}

<SiteFooter>
	<FooterItem><EmailLink address={site.email} /></FooterItem>
	<FooterItem center><Logo /></FooterItem>
	<FooterItem end>{site.author} © {year}</FooterItem>
</SiteFooter>

<Lightbox />
