import { NextResponse } from "next/server";

interface OnlineUser {
  name: string;
  lastPing: number;
}

let onlineUsers: OnlineUser[] = [];

const TIMEOUT = 10000; // 10 secondes

export async function GET() {
  const now = Date.now();

  // Supprime ceux qui n'ont pas pingé depuis plus de TIMEOUT
  onlineUsers = onlineUsers.filter(user => now - user.lastPing <= TIMEOUT);

  return NextResponse.json({
    count: onlineUsers.length,
    names: onlineUsers.map(user => user.name),
  });
}

export async function POST(request: Request) {
  const data = await request.json();
  if (!data.name) return NextResponse.json({ success: false });

  const now = Date.now();
  const existing = onlineUsers.find(u => u.name === data.name);

  if (existing) {
    existing.lastPing = now; // met à jour le dernier ping
  } else {
    onlineUsers.push({ name: data.name, lastPing: now });
  }

  return NextResponse.json({ success: true });
}
