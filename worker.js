export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/cricket/live") {
      if (request.method !== "GET") {
        return new Response("Method not allowed", {
          status: 405
        });
      }

      if (!env.CRICAPI_KEY) {
        return Response.json({
          error: "Cricket API key not configured"
        }, { status: 500 });
      }

      const apiUrl = new URL(
        "https://api.cricapi.com/v1/currentMatches"
      );

      apiUrl.searchParams.set("apikey", env.CRICAPI_KEY);
      apiUrl.searchParams.set("offset", "0");

      try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        return Response.json(data, {
          status: response.status,
          headers: {
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": "*"
          }
        });
      } catch (error) {
        return Response.json({
          error: "Cricket API connection failed"
        }, { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
