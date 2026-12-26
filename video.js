export async function onRequestPost(context) {
  try {
    const { prompt, ratio, duration, style } = await context.request.json();
    const apiKey = context.env.FAL_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: "API key missing hai. Cloudflare Environment Variables mein FAL_KEY add karein." }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const falRes = await fetch("https://queue.fal.run/fal-ai/fast-svd/text-to-video", {
      method: "POST",
      headers: {
        "Authorization": `Key ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: `${prompt}, ${style} style, high quality`,
        aspect_ratio: ratio === "16:9" ? "16:9" : ratio === "9:16" ? "9:16" : "1:1",
        duration: duration === "10s" ? 10 : 5
      })
    });

    const data = await falRes.json();
    return new Response(JSON.stringify(data), {
      status: falRes.ok ? 200 : 400,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
