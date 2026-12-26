import test from 'node:test';
import assert from 'node:assert/strict';
import { canIndex } from '../src/lib/indexing';
import { serviceQuestions } from '../src/data/service-questions';
import { services } from '../src/data/services';
import { site } from '../src/data/site';
import { servicesSchema } from '../src/lib/seo';
import { GET } from '../src/app/llms.txt/route';
import sitemap from '../src/app/sitemap';

test('indexing stays off for previews and respects a production opt-out', () => {
  assert.equal(canIndex('production', undefined), true);
  assert.equal(canIndex('production', 'false'), false);
  assert.equal(canIndex('deploy-preview', 'true'), false);
  assert.equal(canIndex('branch-deploy', 'true'), false);
  assert.equal(canIndex(undefined, undefined), false);
  assert.equal(canIndex(undefined, 'true'), true);
});

test('the public text guide and structured data describe the same services and answers as the site', async () => {
  const guide = await GET().text();
  const graph = servicesSchema['@graph'];
  const list = graph.find(item => 'itemListElement' in item);
  const page = graph.find(item => 'hasPart' in item);
  assert.ok(list && 'itemListElement' in list);
  assert.ok(page && 'hasPart' in page);
  assert.deepEqual(list.itemListElement.map(offer => offer.itemOffered.name), services.map(s => s.name));
  assert.deepEqual(page.hasPart.map(q => ({ question: q.name, answer: q.acceptedAnswer.text })), serviceQuestions);
  for (const service of services) assert.ok(guide.includes(service.name));
  assert.ok(guide.includes(site.email) && guide.includes(site.phone));
  assert.deepEqual(sitemap().map(entry => entry.url), [site.url + '/', site.url + '/digital-marketing']);
});
