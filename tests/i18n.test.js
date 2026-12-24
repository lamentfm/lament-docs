// Run with `bun run test`: it builds first, because the crawl reads the built server.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import test from 'node:test';

/** @param {string} file */
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
/** @param {string} pattern */
const files = (pattern) => globSync(pattern).map((f) => f.replace(/\\/g, '/'));
const english = files('content/{docs,api,changelog}/**/*.svx');
const FENCE = /^[ \t]*```(\w*)\n(.*?)^[ \t]*```/gms;

test('every page exists in both languages', () => {
	const expected = english.map((f) => f.replace('content/', 'content/id/'));
	assert.deepEqual(files('content/id/**/*.svx').sort(), expected.sort());
});

test('translations keep the code, headings, tables and links', () => {
	// Comments, diagrams and plain text blocks may be translated, the rest of the code may not.
	/** @param {string} md */
	const code = (md) =>
		[...md.matchAll(FENCE)].map(([, lang, body]) =>
			lang === 'mermaid' || lang === 'text'
				? lang
				: lang + body.replace(/(#\s|\s\+ |(^|\s)\/\/).*$/gm, '').replace(/[ \t]+$/gm, '')
		);
	/** @param {string} md */
	const shape = (md) => {
		const prose = md.replace(FENCE, '');
		return {
			code: code(md),
			headings: [...prose.matchAll(/^(#+) /gm)].map((m) => m[1]),
			tableRows: prose.match(/^\|/gm)?.length ?? 0,
			links: [...prose.matchAll(/\]\(([^)#]+)/g)].map((m) => m[1].replace(/^\/id\//, '/'))
		};
	};
	for (const file of english) {
		const translation = file.replace('content/', 'content/id/');
		if (!existsSync(translation)) continue; // reported by the test above
		assert.deepEqual(shape(read(translation)), shape(read(file)), translation);
	}
});

test('built site: no dead links, and every link stays in the language of its page', async () => {
	const out = new URL('../.svelte-kit/output/server/', import.meta.url);
	const { Server } = await import(new URL('index.js', out).href);
	const { manifest } = await import(new URL('manifest.js', out).href);
	const server = new Server(manifest);
	await server.init({ env: {} });
	const SITE = 'https://docs.lament.rynds.my.id';
	/** @param {string} path */
	const get = (path) =>
		server.respond(new Request(SITE + path), { getClientAddress: () => '127.0.0.1' });
	/** @param {string} path */
	const other = (path) =>
		/^\/id(\/|$)/.test(path) ? path.slice(3) || '/' : path === '/' ? '/id' : `/id${path}`;

	/** @type {string[]} */
	const problems = [];
	const pages = new Map();
	const links = [];
	const queue = ['/', '/id'];
	/** @param {string} path */
	const add = (path) => queue.includes(path) || queue.push(path);

	// The loop also visits the pages added while it runs.
	for (const path of queue) {
		const res = await get(path);
		if (res.status >= 300 && res.status < 400) {
			const target = res.headers.get('location');
			if (other(path).startsWith('/id') === target.startsWith('/id/'))
				problems.push(`${path} redirects to ${target}, the other language`);
			pages.set(path, { redirect: target });
			add(target);
			continue;
		}
		const html = await res.text();
		pages.set(path, { ids: new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])) });
		if (res.status !== 200) {
			problems.push(`${path} answers ${res.status}`);
			continue;
		}

		const lang = /^\/id(\/|$)/.test(path) ? 'id' : 'en';
		const [en, id] = lang === 'id' ? [other(path), path] : [path, other(path)];
		for (const needed of [
			`<html lang="${lang}">`,
			`rel="canonical" href="${SITE}${path}"`,
			`hreflang="en" href="${SITE}${en}"`,
			`hreflang="id" href="${SITE}${id}"`,
			`hreflang="x-default" href="${SITE}${en}"`
		])
			if (!html.includes(needed)) problems.push(`${path} lacks ${needed}`);
		if (!/<title>.+<\/title>/.test(html) || !/<meta name="description" content=".+"/.test(html))
			problems.push(`${path} lacks a title or description`);
		pages.get(path).title = html.match(/<title>(.*?)<\/title>/)?.[1];
		pages.get(path).description = html.match(/<meta name="description" content="(.*?)"/)?.[1];

		add(other(path));
		for (const [tag, href] of html.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>/g)) {
			const url = new URL(href, SITE + path); // server-rendered links are relative
			if (url.origin !== SITE) continue;
			const target = url.pathname;
			const hash = url.hash.slice(1);
			links.push([path, target, hash]);
			add(target);
			const toggle = tag.includes('hreflang=');
			if (toggle ? target !== other(path) : /^\/id(\/|$)/.test(target) !== (lang === 'id'))
				problems.push(`${path} links to ${target}, the wrong language`);
		}
	}

	for (const [from, target, hash] of links)
		if (hash && pages.get(target)?.ids && !pages.get(target).ids.has(decodeURIComponent(hash)))
			problems.push(`${from} links to ${target}#${hash}, which has no such heading`);
	for (const [path, page] of pages)
		if (path.startsWith('/id') && page.description === pages.get(other(path))?.description)
			if (!page.redirect) problems.push(`${path} has an English description`);

	// Every content page has to be reachable; changelog entries share one page.
	for (const file of english.filter((f) => !f.includes('/changelog/'))) {
		const path = file.replace('content', '').replace('.svx', '');
		if (!pages.has(path)) problems.push(`${path} is not linked from anywhere`);
	}
	assert.deepEqual(problems, []);
	assert.ok(pages.size > 2 * english.filter((f) => !f.includes('/changelog/')).length);
});
