import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ code: 1, msg: "没有文件" }, { status: 400 });
    }

    // 转发到后端 FastAPI 服务
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
    const uploadUrl = `${backendUrl}/api/v1/gateway/upload`;

    const backendFormData = new FormData();
    backendFormData.append("file", file, file.name);

    const response = await fetch(uploadUrl, {
      method: "POST",
      body: backendFormData,
    });

    const result = await response.json();

    return NextResponse.json(result);
  } catch (error) {
    console.error("[Document Upload Proxy] Error:", error);
    return NextResponse.json({ code: 2, msg: "服务器错误" }, { status: 500 });
  }
}
