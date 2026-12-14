import express from "express";
import cors from "cors";
import { db } from "./db.js";
import morgan from "morgan";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const app = express();

app.use(morgan("dev"));
// 보안 헤더 자동 설정
app.use(helmet());
app.use(rateLimit({ windowMs: 60_000, limit: 3, message: { error: "너무 자주 불렀다" } })); // 시험용 3번
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.get("/guestbook", async (req, res) => {
  const [rows] = await db.query("select * from board");
  return res.send(rows);
});

// ㅇㅈ 필요
app.post("/guestbook", async (req, res) => {
  const { secret } = req.headers;

  if (!secret || secret != "sushi") {
    return res.send({ success: false, message: "인증좀;" });
  }

  const { name, title, contents } = req.body;
  const [rows] = await db.query("insert into board (name,title,contents) values (?,?,?)", [name, title, contents]);
  return res.send({ success: true, message: "방명록 생성되었습니다." });
});

app.listen(3001, () => {
  console.log("방명록 따까리 on");
});
