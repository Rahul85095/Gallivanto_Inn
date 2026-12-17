import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outputDirectory = path.resolve('dist', 'gallivanto-inn', 'browser');
const indexPath = path.join(outputDirectory, 'index.html');
const headersPath = path.join(outputDirectory, '_headers');
const html = await readFile(indexPath, 'utf8');
const headers = await readFile(headersPath, 'utf8');
const generatedPolicy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];

if (!generatedPolicy) {
  throw new Error('Angular autoCsp policy was not found in the production index.html.');
}

const generatedHashes = new Set(
  [...generatedPolicy.matchAll(/'sha256-[^']+'/g)].map(([hash]) => hash)
);
const inlineScriptHashes = [
  ...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)
]
  .filter(([, attributes, content]) => !/\bsrc\s*=/i.test(attributes) && content.trim().length > 0)
  .map(([, , content]) => `'sha256-${createHash('sha256').update(content).digest('base64')}'`);

if (inlineScriptHashes.length === 0 || inlineScriptHashes.some((hash) => !generatedHashes.has(hash))) {
  throw new Error('Unable to verify Angular inline bootstrap script hashes against autoCsp.');
}

const policy =
  `default-src 'self'; script-src 'self' ${inlineScriptHashes.join(' ')}; ` +
  `style-src 'self'; style-src-attr 'none'; img-src 'self' data:; font-src 'self'; ` +
  `connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; ` +
  `frame-ancestors 'none'; upgrade-insecure-requests`;
const updatedHeaders = headers.replace(
  /^(\s*Content-Security-Policy:\s*).*$/m,
  `$1${policy}`
);

if (updatedHeaders === headers) {
  throw new Error('Content-Security-Policy header was not found in the production _headers file.');
}

await writeFile(headersPath, updatedHeaders, 'utf8');
