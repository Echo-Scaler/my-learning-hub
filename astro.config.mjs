// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Learning Hub',
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: '🐘 PHP Course',
					items: [{ autogenerate: { directory: 'php' } }],
				},
				{
					label: '⚡ JavaScript Course',
					items: [{ autogenerate: { directory: 'javascript' } }],
				},
				{
					label: '🔥 Laravel Framework',
					items: [{ autogenerate: { directory: 'laravel' } }],
				},
				{
					label: '🐬 MySQL Database',
					items: [{ autogenerate: { directory: 'mysql' } }],
				},
				{
					label: '🛍️ EC-CUBE Special Course',
					items: [{ autogenerate: { directory: 'eccube' } }],
				},
				{
					label: '🐳 Docker & DevOps',
					items: [{ autogenerate: { directory: 'devops' } }],
				},
				{
					label: '🎯 TOEIC Preparation',
					items: [{ autogenerate: { directory: 'toeic' } }],
				},
			],
		}),
	],
});
