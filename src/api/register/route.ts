import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();
export async function POST(req:Request) {
    try{
        const body = await req.json();
        const {fullname,name,email,password,Birth_date} = body

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
      data: {
        name,
        password: hashedPassword,
      },
    });

    return NextResponse.json({ success: true, user: newUser });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
   