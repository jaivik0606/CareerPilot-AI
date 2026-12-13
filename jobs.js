export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const source = (url.searchParams.get("source") || "").toLowerCase();
  const board = (url.searchParams.get("board") || "").trim();
  if (!board || board.length > 120 || !/^[a-zA-Z0-9._-]+$/.test(board)) {
    return Response.json({ error: "Enter a valid public company board ID." }, { status: 400 });
  }
  let endpoint;
  if (source === "greenhouse") {
    endpoint = `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(board)}/jobs?content=true`;
  } else if (source === "lever") {
    endpoint = `https://api.lever.co/v0/postings/${encodeURIComponent(board)}?mode=json`;
  } else {
    return Response.json({ error: "Supported sources: greenhouse and lever." }, { status: 400 });
  }
  try {
    const upstream = await fetch(endpoint, { headers: { "Accept": "application/json", "User-Agent": "CareerPilot-Free/1.0" } });
    if (!upstream.ok) return Response.json({ error: `The job board returned ${upstream.status}. Check the board ID.` }, { status: upstream.status });
    const raw = await upstream.json();
    let jobs;
    if (source === "greenhouse") {
      jobs = (raw.jobs || []).map(j => ({
        id: String(j.id), title: j.title || "Untitled role",
        company: board, location: j.location?.name || "",
        department: (j.departments || []).map(x => x.name).join(", "),
        url: j.absolute_url || ""
      }));
    } else {
      jobs = (Array.isArray(raw) ? raw : []).map(j => ({
        id: String(j.id), title: j.text || "Untitled role",
        company: board,
        location: j.categories?.location || "",
        department: [j.categories?.team, j.categories?.department].filter(Boolean).join(" · "),
        url: j.hostedUrl || j.applyUrl || ""
      }));
    }
    return Response.json({ source, board, count: jobs.length, jobs }, {
      headers: { "Cache-Control": "public, max-age=300" }
    });
  } catch {
    return Response.json({ error: "Unable to reach the public job feed right now." }, { status: 502 });
  }
}
