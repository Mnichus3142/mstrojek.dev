import { defineConfig } from '@cloudflare/config';

export default defineConfig({
	worker: {
		name: 'mstrojek-dev',
		compatibilityDate: '2026-12-25'
	}
});
