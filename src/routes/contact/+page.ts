import { metadata } from '../../content/contact.svx';

export function load() {
	return { title: metadata.title, description: metadata.description };
}
