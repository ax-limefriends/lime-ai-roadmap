import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const dbPath = path.join(process.cwd(), "src/data/usersDb.json");

export interface UserDbEntry {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
}

// 유저 목록 조회 (파일이 없을 경우 암호화 해시 시딩 진행)
export function getUsers(): UserDbEntry[] {
  const dirPath = path.dirname(dbPath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  if (!fs.existsSync(dbPath)) {
    // 초기 계정 비밀번호 'lime1234!' 암호화 해싱 시딩
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync("lime1234!", salt);
    
    const seedUsers: UserDbEntry[] = [
      {
        id: "1",
        name: "라임 관리자",
        email: "admin@limefriends.com",
        password: hashedPassword,
        role: "admin"
      },
      {
        id: "2",
        name: "라임 컨설턴트",
        email: "consultant@limefriends.com",
        password: hashedPassword,
        role: "consultant"
      },
      {
        id: "3",
        name: "라임 교육생",
        email: "student@limefriends.com",
        password: hashedPassword,
        role: "student"
      }
    ];
    
    fs.writeFileSync(dbPath, JSON.stringify(seedUsers, null, 2), "utf8");
    return seedUsers;
  }

  try {
    const data = fs.readFileSync(dbPath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to parse usersDb.json, returning empty array:", error);
    return [];
  }
}

// 유저 정보 파일에 보존
export function saveUsers(users: UserDbEntry[]): void {
  const dirPath = path.dirname(dbPath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  fs.writeFileSync(dbPath, JSON.stringify(users, null, 2), "utf8");
}
