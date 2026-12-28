import { metadata } from '../../content/about.svx';

export function load() {
	return { title: metadata.title, description: metadata.description };
}
