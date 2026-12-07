// Relay for the HilltopAds VAST ad tag. The ad server returns 404 to some
// non-browser clients and can stall, which left the site's video player
// spinning forever. Fetching server-side with a browser user-agent and a hard
// timeout gives the player a reliable, CORS-clean response.
const VAST_AD_TAG_URL =
  'https://enchantingboss.com/dHm.FLzhdLGXNWvkZmGvUZ/Qe-mM9wuoZ/UPl/ksP/Twcn2zOuTBgI2oOrDjUmtqN/zMYr5OO/D-Y/4nOlQB';

const BROWSER_UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(VAST_AD_TAG_URL, {
      headers: {
        'User-Agent': BROWSER_UA,
        'Accept': 'application/xml, text/xml, */*',
      },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: `upstream_${res.status}` }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const xml = await res.text();
    if (!xml.includes('<VAST')) {
      return new Response(
        JSON.stringify({ error: 'not_vast' }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(xml, {
      headers: { ...corsHeaders, 'Content-Type': 'text/xml; charset=utf-8' },
    });
  } catch (err) {
    const message = err instanceof Error && err.name === 'AbortError' ? 'upstream_timeout' : 'upstream_error';
    return new Response(
      JSON.stringify({ error: message }),
      { status: 504, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
