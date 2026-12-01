import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((l) => l.id));

export async function POST(req: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await req.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }
  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다" }, { status: 503 });
  }

  const client = await clientPromise;
  await client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection("clicks")
    .updateOne(
      { linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );

  return NextResponse.json({ ok: true });
}
