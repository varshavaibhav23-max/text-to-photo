export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const prompt = (body?.prompt || "").trim();
    const ratio = body?.ratio || "1:1";
    const duration = body?.duration || "5s";
    const style = body?.style || "Realistic";

    if (!prompt) {
      return new Response(JSON.stringify({ error: "Please provide a prompt." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const apiKey = context.env.FAL_KEY;
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Server configuration error: FAL_KEY missing." }), {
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
