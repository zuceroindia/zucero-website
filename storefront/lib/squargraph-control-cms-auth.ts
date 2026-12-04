import { authenticatedEmail } from "@/lib/server-auth";

type CmsFeature = "read" | "publish" | "media";

export async function isCmsMerchant() {
  const merchantEmail = (process.env.ORDER_NOTIFICATION_EMAIL || "zucero.thegoodsugar@gmail.com").trim().toLowerCase();
  return (await authenticatedEmail()) === merchantEmail;
}

export async function isAuthorizedCmsRequest(request: Request, feature: CmsFeature) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host") ?? new URL(request.url).host;
  if (request.method !== "GET" && origin && ![`https://${requestHost}`, `http://${requestHost}`].includes(origin)) {
    return false;
  }

  const controlUrl = process.env.SQUARGRAPH_CONTROL_SUPABASE_URL?.trim();
  const controlKey = process.env.SQUARGRAPH_CONTROL_PUBLISHABLE_KEY?.trim();
  const authorization = request.headers.get("authorization");
  if (!authorization) return isCmsMerchant();
  if (!controlUrl || !controlKey || !/^Bearer\s+\S+$/i.test(authorization)) {
    return false;
  }

  try {
    const response = await fetch(
      `${controlUrl.replace(/\/+$/, "")}/rest/v1/rpc/control_client_access`,
      {
        method: "POST",
        cache: "no-store",
        headers: {
          apikey: controlKey,
          Authorization: authorization,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          p_client_key: "zucero",
          p_feature: feature,
        }),
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!response.ok) return false;
    const access = (await response.json()) as { allowed?: boolean };
    return access?.allowed === true;
  } catch {
    return false;
  }
}
