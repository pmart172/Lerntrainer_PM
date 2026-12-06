import { readFile, readdir, writeFile } from 'node:fs/promises';

const directory = new URL('./', import.meta.url);
const read = file => readFile(new URL(file, directory), 'utf8');
const files = (await readdir(new URL('pages/', directory))).filter(file => file.endsWith('.html')).sort();
const pages = await Promise.all(files.map(file => read('pages/' + file)));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const links = pages.map((page, index) => {
  const title = page.match(/<h2>([^<]+)<\/h2>/)?.[1];
  const id = page.match(/<article id="([a-z0-9-]+)"/)?.[1];
  if (!title || !id) throw new Error('Titel oder ID fehlt in ' + files[index]);
  return `<a href="#${id}">${escape(title)}</a>`;
});
const styles = await read('style.css');
const html = (await read('shell.html'))
  .replace('/*STYLES*/', () => styles)
  .replace('<!-- NAV -->', () => links.join('\n'))
  .replace('<!-- PAGES -->', () => pages.join('\n'));

await writeFile(new URL('index.html', directory), html);
