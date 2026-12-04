import { getLiveCMSConfig } from "@/lib/cms";
import { siteContentIssue } from "@/lib/site-content-validation";
import { validateCatalog } from "@/lib/catalog-editor";
import { NextResponse } from "next/server";
import {
  CMSConflict,
  getCMSHistory,
  getEditableCMSConfig,
  historyMetadata,
  isEditableCMSConfig,
  publishCMS,
} from "@/lib/cms-publishing";
import { isAuthorizedCmsRequest } from "@/lib/squargraph-control-cms-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAuthorizedCmsRequest(request, "read"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const [config, history] = await Promise.all([getEditableCMSConfig(), getCMSHistory()]);
    return NextResponse.json({ ok: true, config, commits: historyMetadata(history) }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Unable to load editable website content", error);
    return NextResponse.json({ error: "Could not load website content from storage." }, { status: 503 });
  }
}

async function update(request: Request, rollback: boolean) {
  if (!(await isAuthorizedCmsRequest(request, "publish"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (typeof body?.expectedUpdatedAt !== "string") {
    return NextResponse.json({ error: "Reload the editor to get the current website version." }, { status: 400 });
  }

  try {
    const history = await getCMSHistory();
    const snapshot = rollback ? history.find(({ id }) => id === body.commitId) : undefined;
    if (rollback && !snapshot) {
      return NextResponse.json({ error: "That website version was not found." }, { status: 404 });
    }
    let config = snapshot ? snapshot.configSnapshot : body.config;
    if (!snapshot && !isEditableCMSConfig(config)) {
      return NextResponse.json({ error: "The website content payload is invalid." }, { status: 400 });
    }
    if (!snapshot) {
      const contentError = siteContentIssue(config);
      if (contentError) return NextResponse.json({ error: contentError }, { status: 400 });
      const catalog = validateCatalog(config.products);
      if ("error" in catalog) return NextResponse.json({ error: catalog.error }, { status: 400 });
      config = { ...config, catalogVersion: 1, products: catalog.products };
    }
    const message = snapshot
      ? "restoring " + snapshot.timestamp
      : typeof body.commitMessage === "string" && body.commitMessage.trim()
        ? body.commitMessage.trim().slice(0, 200)
        : "updating website content";
    const result = await publishCMS(config, body.expectedUpdatedAt, history, message);
    let liveConfirmed = false;
    for (const delay of [0, 300, 800]) {
      if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
      const live = await getLiveCMSConfig({ requireCurrentCatalog: true }).catch(() => null);
      if (live?.updatedAt === result.config.updatedAt) {
        liveConfirmed = true;
        break;
      }
    }
    return NextResponse.json({ ok: true, success: true, liveConfirmed, ...result });
  } catch (error) {
    if (error instanceof CMSConflict) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    console.error("Unable to publish website content", error);
    return NextResponse.json({ error: "Could not publish website content." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  return update(request, false);
}

export async function PUT(request: Request) {
  return update(request, true);
}
