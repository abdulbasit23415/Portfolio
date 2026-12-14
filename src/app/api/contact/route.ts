import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// Per-instance limits bound mail volume without a separate storage service.
let windowEnds = 0
let sent = 0
const limits = { name: 100, email: 254, subject: 160, message: 4000 } as const
const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(req: Request) {
  if (!req.headers.get('content-type')?.includes('application/json')) return fail('Expected JSON.', 415)
  if (Number(req.headers.get('content-length')) > 24000) return fail('Message too large.', 413)
  const body = await req.json().catch(() => null)
  if (!body || Object.entries(limits).some(([key, max]) =>
    typeof body[key] !== 'string' || !body[key].trim() || body[key].length > max
  )) return fail('Check the required fields and message length.', 400)
  const { name, email, subject, message } = body
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || /[\r\n]/.test(subject + name)) return fail('Check your email address and subject.', 400)
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (!user || !pass) return fail('Email is temporarily unavailable.', 503)
  if (Date.now() >= windowEnds) { windowEnds = Date.now() + 60000; sent = 0 }
  if (sent >= 8) return fail('Please try again in a minute.', 429)
  sent++
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: user, to: user, replyTo: email, subject: `Portfolio inquiry: ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    return NextResponse.json({ message: 'Message sent successfully' })
  } catch {
    return fail('Message could not be sent. Please email me directly.', 502)
  }
}
