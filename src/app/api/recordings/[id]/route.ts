import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { speakingEntries } from "@/db/schema";
import { verifySession } from "@/lib/dal";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await verifySession();
  const entry = await db.query.speakingEntries.findFirst({
    where: and(
      eq(speakingEntries.id, Number((await params).id)),
      eq(speakingEntries.userId, userId),
    ),
    columns: { audioUrl: true },
  });
  const match = entry?.audioUrl?.match(
    /^data:(audio\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/,
  );
  if (!match) return new Response("Recording not found", { status: 404 });
  return new Response(Buffer.from(match[2], "base64"), {
    headers: {
      "Content-Type": match[1],
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
