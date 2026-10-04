// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Course groups: the sidebar column is never rendered (see src/routeData.ts),
// but this data powers prev/next pagination and the lesson picker.
const courses = [
	{ label: 'PHP', directory: 'php' },
	{ label: 'JavaScript', directory: 'javascript' },
	{ label: 'Laravel', directory: 'laravel' },
	{ label: 'MySQL', directory: 'mysql' },
	{ label: 'EC-CUBE', directory: 'eccube' },
	{ label: 'Docker & DevOps', directory: 'devops' },
	{ label: 'TOEIC', directory: 'toeic' },
	{ label: 'Japanese N1', directory: 'japanese' },
];

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'LearnStack',
			customCss: ['./src/styles/custom.css'],
			tableOfContents: false,
			routeMiddleware: './src/routeData.ts',
			sidebar: courses.map(({ label, directory }) => ({
				label,
				collapsed: true,
				items: [{ autogenerate: { directory } }],
			})),
			components: {
				Header: './src/components/CustomHeader.astro',
				Sidebar: './src/components/EmptySidebar.astro',
				Pagination: './src/components/CustomPagination.astro',
				Search: './src/components/CustomSearch.astro',
			},
		}),
	],
});
