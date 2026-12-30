import { type NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity → Next revalidation webhook.
 *
 * Configure a webhook in Sanity (manage.sanity.io → API → Webhooks) that POSTs
 * here on create/update/delete, with a secret and a projection that includes
 * the document type, e.g.  { "_type": _type }
 *
 * We expire the matching tag immediately ({ expire: 0 }) because the client
 * changes the live-stream URL minutes before a service and needs it live now.
 * Our cache tags are the Sanity document types ("siteSettings", "review").
 */
type WebhookPayload = { _type?: string };

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      process.env.SANITY_REVALIDATE_SECRET
    );

    if (!isValidSignature) {
      return new NextResponse("Invalid signature", { status: 401 });
    }

    if (!body?._type) {
      return new NextResponse("Bad request: missing _type in payload", {
        status: 400,
      });
    }

    revalidateTag(body._type, { expire: 0 });

    return NextResponse.json({
      revalidated: true,
      tag: body._type,
      now: Date.now(),
    });
  } catch (err) {
    console.error("[revalidate] webhook error:", err);
    return new NextResponse("Error revalidating", { status: 500 });
  }
}
