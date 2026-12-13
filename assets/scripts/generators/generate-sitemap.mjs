// Gerador de sitemap.xml na raiz

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const USERNAME = 'nadsondejesusalmeida';
const ROOT_REPO_NAME = `${USERNAME}.github.io`;
const DOMAIN = `https://${ROOT_REPO_NAME}`;

const REPO_ROOT = process.cwd();

const IGNORED_FILES = ['404.html'];
const IGNORED_FOLDERS = ['node_modules', 'partials', 'assets'];

function escapeXml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function getGitLastMod(fullPath) {
	try {
		const relPath = path.relative(REPO_ROOT, fullPath).replace(/\\/g, '/');
		const dateStr = execSync(`git log -1 --format=%cI -- "${relPath}"`, {
			cwd: REPO_ROOT,
			encoding: 'utf8',
			stdio: ['pipe', 'pipe', 'ignore']
		}).trim();

		if (dateStr) {
			return dateStr.split('T')[0];
		}
	} catch {
		// Fallback abaixo caso não haja histórico git disponível
	}
	return fs.statSync(fullPath).mtime.toISOString().split('T')[0];
}

function searchPages(dir, listOfFiles = []) {
	const items = fs.readdirSync(dir, { withFileTypes: true });

	for (const item of items) {
		if (item.name.startsWith('.')) continue;

		const fullPath = path.join(dir, item.name);

		if (item.isDirectory()) {
			if (!IGNORED_FOLDERS.includes(item.name)) {
				searchPages(fullPath, listOfFiles);
			}
		} else if (
			item.isFile() &&
			item.name.endsWith('.html') &&
			!IGNORED_FILES.includes(item.name)
		) {
			const relPath = path
				.relative(REPO_ROOT, fullPath)
				.replace(/\\/g, '/');
			let route = relPath;

			if (route === 'index.html') {
				route = '';
			} else if (route.endsWith('/index.html')) {
				route = route.replace(/\/index\.html$/, '/');
			} else {
				route = route.replace(/\.html$/, '');
			}

			listOfFiles.push({
				loc: `${DOMAIN}/${route}`,
				lastmod: getGitLastMod(fullPath)
			});
		}
	}

	return listOfFiles;
}

async function getRepoEntries() {
	const headers = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'sitemap-generator-script'
	};

	if (process.env.GITHUB_TOKEN) {
		headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	}

	const url = `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner`;
	const response = await fetch(url, { headers });

	if (!response.ok) {
		throw new Error(`Falha ao buscar repositórios: ${response.status} ${response.statusText}`);
	}

	const repos = await response.json();

	return repos
		.filter(repo =>
			repo.name !== ROOT_REPO_NAME &&
			!repo.archived &&
			!repo.disabled &&
			repo.has_pages
		)
		.map(repo => ({
			loc: `${DOMAIN}/${repo.name}/`,
			lastmod: (repo.pushed_at || repo.updated_at || '').split('T')[0]
		}));
}

const repoEntries = (await getRepoEntries()) ?? [];
const pageEntries = searchPages(REPO_ROOT);
const allEntries = [...pageEntries, ...repoEntries];

const urlsXml = allEntries
	.map(
		entry => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
  </url>`
	)
	.join('\n');

const finalSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

fs.writeFileSync(path.join(REPO_ROOT, 'sitemap.xml'), finalSitemap, 'utf8');
console.log(`sitemap.xml gerado com ${allEntries.length} URLs.`);
