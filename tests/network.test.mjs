import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Colophon, Masthead, HEARTLAND_NETWORK, HEARTLAND_EXTERNAL_LINKS } from '../dist/index.js';
import * as tokens from '../dist/tokens/network.js';

const resources = 'https://heartlandprotocol.org/implementation#resources';
const render = (component, props) => renderToStaticMarkup(createElement(component, props));

test('package and lockfile identify the same build', () => {
  const read = (file) => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
  const manifest = read('package.json');
  const lock = read('package-lock.json');
  assert.equal(lock.version, manifest.version);
  assert.equal(lock.packages[''].version, manifest.version);
});

test('both entry points keep eight site IDs and one resource destination', () => {
  assert.deepEqual(HEARTLAND_NETWORK, tokens.HEARTLAND_NETWORK);
  assert.deepEqual(HEARTLAND_EXTERNAL_LINKS, tokens.HEARTLAND_EXTERNAL_LINKS);
  assert.deepEqual(HEARTLAND_NETWORK.map(({ id }) => id), ['home', 'app', 'scoring', 'guide', 'atlas', 'redcap', 'synthetic', 'fhir']);
  assert.equal(HEARTLAND_EXTERNAL_LINKS.resources, resources);
  assert.doesNotMatch(tokens.findSite('scoring').tagline, /zero.dependenc/i);
  assert.match(tokens.findSite('scoring').tagline, /not been validated/);
});

test('the default menu and footer link the resources without changing active site', () => {
  for (const { id } of HEARTLAND_NETWORK) {
    for (const component of [Masthead, Colophon]) {
      const html = render(component, { currentSite: id });
      assert.equal(html.split('href="' + resources + '"').length, 2);
      assert.equal(html.split('aria-current="page"').length, 2);
    }
  }
  const custom = render(Masthead, { currentSite: 'home', navItems: [{ label: 'Custom', href: '/local' }] });
  assert.match(custom, /href="\/local"/);
  assert.doesNotMatch(custom, /Implementation resources/);
});

test('archived toolkits, site software, its version and individual reuse terms remain distinct', () => {
  const html = render(Colophon, {
    currentSite: 'app', version: 'vSample',
    archive: { label: 'Previous software release', href: 'https://example.invalid/software' },
  });
  assert.match(html, /zenodo\.23076249"[^>]*>Toolkit v3\.4\.1 archive/);
  assert.match(html, /zenodo\.19101219"[^>]*>Earlier toolkit v3\.3/);
  assert.match(html, /Previous software release/);
  assert.match(html, /Heartland · App · vSample/);
  assert.match(html, /Check each resource for its license/);
  assert.match(html, /Educational implementation-support resource/);
  assert.match(html, /no medical advice or diagnosis/);
  assert.doesNotMatch(html, /Released under MIT|· open source/);
});
