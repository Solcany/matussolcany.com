import { resolve } from '$app/paths';

export const site = {
	title: 'Matúš Solčány',
	author: 'Matúš Solčány',
	description: 'The portfolio of information designer and frontend developer Matúš Solčány',
	jobTitle: 'Information designer and frontend developer',
	employer: 'University of Amsterdam',
	url: 'https://matussolcany.com',
	email: 'matus.solcany@protonmail.com',
	locale: 'en_US',
	image: { src: '/images/ogimage.jpg', width: 1200, height: 630 },
	imageAlt: 'The home page of the portfolio, with the Latent Garden and Amsterdam Time Machine Data Index projects',
	links: ['https://linkedin.com/in/matus-solcany-631792209', 'https://github.com/solcany']
};

export const nav = [
	{ name: 'Projects', href: resolve('/'), routes: ['/', '/projects/[slug]'] },
	{ name: 'About', href: resolve('about/'), routes: ['/about'] },
	{ name: 'Contact', href: resolve('contact/'), routes: ['/contact'] }
];
