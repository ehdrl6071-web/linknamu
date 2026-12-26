import { MongoClient } from "mongodb";
import { links } from "@/lib/links";

// 없으면 Next 14가 GET 응답을 빌드 시점 값으로 고정한다.
export const dynamic = "force-dynamic";

// 개발 중 핫 리로드마다 연결이 새로 생기지 않도록 globalThis에 보관한다.
const globalForMongo = globalThis as { mongoClient?: MongoClient };

function clicks() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다.");
  globalForMongo.mongoClient ??= new MongoClient(uri);
  return globalForMongo.mongoClient
    .db("linknamu")
    .collection<{ _id: string; count: number }>("clicks");
}

export async function GET() {
  const docs = await clicks().find().toArray();
  return Response.json(Object.fromEntries(docs.map((doc) => [doc._id, doc.count])));
}

export async function POST(request: Request) {
  const id = await request.text();
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const doc = await clicks().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return Response.json({ [id]: doc?.count });
}
