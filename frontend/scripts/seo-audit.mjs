import { load } from 'cheerio';

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || 'http://localhost:3000';
  let strictProd = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--url' && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--url=')) {
      url = arg.slice('--url='.length);
    } else if (arg === '--prod') {
      strictProd = true;
    }
  }
  return { baseUrl: url.replace(/\/+$/, ''), strictProd };
}

async function fetchWithTimeout(targetUrl, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(targetUrl, { signal: controller.signal, redirect: 'manual' });
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const { baseUrl, strictProd } = parseArgs(process.argv.slice(2));
  const results = [];
  let failures = 0;
  let warnings = 0;

  const record = (status, label, detail) => {
    results.push({ status, label, detail });
    if (status === 'FAIL') failures += 1;
    if (status === 'WARN') warnings += 1;
    console.log(`[${status}] ${label}: ${detail}`);
  };

  console.log(`\nRunning SEO audit against: ${baseUrl}\n`);

  // 1. Homepage check
  let html = '';
  try {
    const res = await fetchWithTimeout(`${baseUrl}/`);
    const contentType = res.headers.get('content-type') || '';
    const xRobots = res.headers.get('x-robots-tag') || '';

    if (res.status !== 200) {
      record('FAIL', 'Homepage HTTP status', `Expected 200, got ${res.status}`);
    } else {
      record('PASS', 'Homepage HTTP status', '200 OK');
    }

    if (!contentType.includes('text/html')) {
      record('FAIL', 'Content-Type', `Expected text/html, got ${contentType}`);
    } else {
      record('PASS', 'Content-Type', contentType);
    }

    if (xRobots.toLowerCase().includes('noindex')) {
      record('FAIL', 'X-Robots-Tag', `Unexpected noindex header: ${xRobots}`);
    } else {
      record('PASS', 'X-Robots-Tag', 'No unexpected noindex directive');
    }

    html = await res.text();
  } catch (err) {
    record('FAIL', 'Homepage fetch', err instanceof Error ? err.message : String(err));
    process.exit(1);
  }

  const $ = load(html);

  // 2. Meta tags & canonical
  const title = $('title').text().trim();
  if (!title) {
    record('FAIL', 'Title tag', 'Missing or empty <title>');
  } else {
    record('PASS', 'Title tag', `"${title}" (${title.length} chars)`);
  }

  const description = $('meta[name="description"]').attr('content')?.trim() || '';
  if (!description) {
    record('FAIL', 'Meta description', 'Missing or empty meta description');
  } else {
    record('PASS', 'Meta description', `${description.length} chars`);
  }

  const robotsMeta = $('meta[name="robots"]').attr('content')?.toLowerCase() || '';
  if (robotsMeta.includes('noindex')) {
    record('FAIL', 'Meta robots', `Unexpected noindex: ${robotsMeta}`);
  } else {
    record('PASS', 'Meta robots', robotsMeta || 'default indexable');
  }

  const canonicals = $('link[rel="canonical"]');
  if (canonicals.length !== 1) {
    record('FAIL', 'Canonical link', `Expected 1 canonical tag, found ${canonicals.length}`);
  } else {
    const href = canonicals.attr('href') || '';
    if (href.includes('example.com')) {
      record('FAIL', 'Canonical URL', `Placeholder domain detected: ${href}`);
    } else if (href.includes('localhost') && strictProd) {
      record('FAIL', 'Canonical URL', `Localhost canonical in prod mode: ${href}`);
    } else if (href.includes('localhost')) {
      record(
        'WARN',
        'Canonical URL',
        `${href} (local dev default — set NEXT_PUBLIC_SITE_URL for production)`
      );
    } else {
      record('PASS', 'Canonical URL', href);
    }
  }

  // 3. Headings & visible content
  const h1Elements = $('h1');
  if (h1Elements.length !== 1) {
    record('FAIL', 'Primary H1', `Expected exactly 1 H1, found ${h1Elements.length}`);
  } else {
    record('PASS', 'Primary H1', `"${h1Elements.first().text().trim()}"`);
  }

  const bodyClone = $('body').clone();
  bodyClone.find('script, style, noscript').remove();
  const visibleText = bodyClone.text().replace(/\s+/g, ' ').trim();
  const wordCount = visibleText ? visibleText.split(' ').length : 0;
  if (wordCount < 150) {
    record('FAIL', 'Initial HTML content', `Too little visible text (${wordCount} words)`);
  } else {
    record('PASS', 'Initial HTML content', `${wordCount} visible words in initial HTML`);
  }

  // 4. Duplicate IDs
  const idCounts = new Map();
  $('[id]').each((_, el) => {
    const id = $(el).attr('id');
    if (id) idCounts.set(id, (idCounts.get(id) || 0) + 1);
  });
  const dupIds = [...idCounts.entries()].filter(([, count]) => count > 1);
  if (dupIds.length > 0) {
    record('FAIL', 'Duplicate IDs', dupIds.map(([id]) => id).join(', '));
  } else {
    record('PASS', 'Duplicate IDs', 'None');
  }

  // 5. Image alt attributes
  const missingAlt = $('img').filter((_, el) => $(el).attr('alt') === undefined).length;
  if (missingAlt > 0) {
    record('FAIL', 'Image alt attributes', `${missingAlt} <img> elements missing alt`);
  } else {
    record('PASS', 'Image alt attributes', 'All <img> elements have alt attributes (or SVG-only)');
  }

  // 6. JSON-LD scripts
  const ldScripts = $('script[type="application/ld+json"]');
  if (ldScripts.length === 0) {
    record('FAIL', 'JSON-LD', 'No JSON-LD structured data found');
  } else {
    let validGraphs = 0;
    ldScripts.each((idx, el) => {
      try {
        const parsed = JSON.parse($(el).html() || '{}');
        if (parsed['@context'] && (parsed['@graph'] || parsed['@type'])) {
          validGraphs += 1;
        }
      } catch (err) {
        record('FAIL', `JSON-LD #${idx + 1}`, `Malformed JSON: ${err}`);
      }
    });
    if (validGraphs === ldScripts.length) {
      record('PASS', 'JSON-LD', `${validGraphs} valid structured data script(s) parsed`);
    }
  }

  // 7. robots.txt and sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${baseUrl}/robots.txt`);
    const robotsTxt = await robotsRes.text();
    if (robotsRes.status === 200 && robotsTxt.toLowerCase().includes('sitemap:')) {
      record('PASS', 'robots.txt', '200 OK with Sitemap directive');
    } else {
      record('FAIL', 'robots.txt', `Status ${robotsRes.status} or missing Sitemap`);
    }
  } catch (err) {
    record('FAIL', 'robots.txt', String(err));
  }

  try {
    const sitemapRes = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    const sitemapXml = await sitemapRes.text();
    if (sitemapRes.status === 200 && sitemapXml.includes('<urlset')) {
      const $xml = load(sitemapXml, { xmlMode: true });
      const locs = $xml('url > loc')
        .map((_, el) => $xml(el).text().trim())
        .get();
      record('PASS', 'sitemap.xml', `200 OK with ${locs.length} URL(s)`);

      let routeFailures = 0;
      for (const loc of locs) {
        try {
          const parsedLoc = new URL(loc);
          const checkUrl = `${baseUrl}${parsedLoc.pathname}`;
          const routeRes = await fetchWithTimeout(checkUrl);
          if (routeRes.status !== 200) {
            routeFailures += 1;
            record('FAIL', `Sitemap route ${parsedLoc.pathname}`, `Expected 200, got ${routeRes.status}`);
          }
        } catch (err) {
          routeFailures += 1;
          record('FAIL', `Sitemap route ${loc}`, String(err));
        }
      }
      if (routeFailures === 0 && locs.length > 0) {
        record('PASS', 'Sitemap route health', `All ${locs.length} sitemap URLs returned 200 OK`);
      }
    } else {
      record('FAIL', 'sitemap.xml', `Status ${sitemapRes.status} or invalid XML`);
    }
  } catch (err) {
    record('FAIL', 'sitemap.xml', String(err));
  }

  // 8. Public asset checks (OG image & icon)
  const assetUrls = [];
  const ogImage = $('meta[property="og:image"]').attr('content');
  if (ogImage) assetUrls.push(ogImage);
  const iconHref = $('link[rel="icon"]').attr('href');
  if (iconHref) assetUrls.push(iconHref);

  for (const rawAsset of assetUrls) {
    try {
      const resolved = new URL(rawAsset, baseUrl);
      const localCheckUrl = `${baseUrl}${resolved.pathname}${resolved.search}`;
      const assetRes = await fetchWithTimeout(localCheckUrl);
      if (assetRes.status === 200) {
        record('PASS', `Asset ${resolved.pathname}`, '200 OK');
      } else {
        record('FAIL', `Asset ${resolved.pathname}`, `Expected 200, got ${assetRes.status}`);
      }
    } catch (err) {
      record('FAIL', `Asset ${rawAsset}`, String(err));
    }
  }

  console.log(`\nSummary: ${results.length - failures - warnings} passed, ${warnings} warnings, ${failures} failures.`);
  if (failures > 0) {
    process.exit(1);
  }
}

main();
