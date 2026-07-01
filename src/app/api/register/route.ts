import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getUsers, saveUsers, UserDbEntry } from "@/lib/users";

export async function POST(request: Request) {
  try {
    const { name, email, password, role } = await request.json();

    // 유효성 기본 검사
    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { message: "모든 필드를 입력해 주세요." },
        { status: 400 }
      );
    }

    // 이메일 중복 검사
    const users = getUsers();
    const isDup = users.some(u => u.email === email);
    if (isDup) {
      return NextResponse.json(
        { message: "이미 사용 중인 이메일 주소입니다." },
        { status: 400 }
      );
    }

    // 비밀번호 암호화
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);

    // 새 유저 구조 정의
    const newUser: UserDbEntry = {
      id: Date.now().toString(), // 임시 ID 발급
      name,
      email,
      password: hashedPassword,
      role
    };

    // DB 파일 업데이트 저장
    users.push(newUser);
    saveUsers(users);

    return NextResponse.json(
      { message: "회원가입이 완료되었습니다.", userId: newUser.id },
      { status: 201 }
    );

  } catch (error) {
    console.error("Signup API error:", error);
    return NextResponse.json(
      { message: "회원가입 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
