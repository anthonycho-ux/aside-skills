// Run in the Aside REPL after capturing calls with the fetch/XHR patch
// from the derive-site-api skill. Writes a minimal HAR to disk so
// har_to_client.py can distill it.
// Usage: const file = await dumpHar('/abs/path/out.har');
async function dumpHar(outPath) {
  const calls = await page.evaluate(() => window.__capturedCalls || []);
  const entries = calls.map(c => ({
    startedDateTime: new Date().toISOString(),
    time: 0,
    request: {
      method: c.method || 'GET',
      url: c.url,
      headers: Object.entries(c.reqHeaders || {}).map(([name, value]) => ({ name, value: String(value) })),
      postData: c.reqBody ? { mimeType: 'application/json', text: c.reqBody } : undefined,
      _resourceType: 'xhr',
    },
    response: {
      status: c.status || 0,
      headers: [],
      content: { mimeType: 'application/json', text: c.respBody || '' },
    },
  }));
  const har = { log: { version: '1.2', creator: { name: 'aside-repl', version: '1' }, entries } };
  await fs.writeFile(outPath, JSON.stringify(har));
  return { outPath, entries: entries.length };
}
