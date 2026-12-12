import { createHmac, timingSafeEqual, randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { COURSE_AMOUNT, CURRENCY } from '@/config/payment';
export const ORDER_COOKIE = 'rpm_order';
export const RECEIPT_COOKIE = 'rpm_receipt';
export type OrderSession = { orderId: string; amount: number; mode: 'test' | 'live'; exp: number };
export type Receipt = OrderSession & { paymentId: string; paidAt: number };
type Payment = { id: string; order_id: string; amount: number; currency: string; status: string; captured: boolean; created_at: number; amount_refunded?: number };
type Order = { id: string; amount: number; currency: string; status: string };
export class PaymentError extends Error { constructor(message: string, public status = 400) { super(message); } }
export function config() {
  const key = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  if (!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(key) || !secret) throw new PaymentError('Payments are not configured yet. Please try again later.', 503);
  return { key, secret, mode: key.startsWith('rzp_live_') ? 'live' as const : 'test' as const };
}
const hmac = (secret: string, message: string) => createHmac('sha256', secret).update(message).digest('hex');
export function equalHex(a: string, b: string) { return /^[a-f0-9]{64}$/i.test(a) && /^[a-f0-9]{64}$/i.test(b) && timingSafeEqual(Buffer.from(a,'hex'),Buffer.from(b,'hex')); }
function seal(kind: string, value: OrderSession | Receipt) { const payload = Buffer.from(JSON.stringify(value)).toString('base64url'); return `${payload}.${hmac(config().secret,`${kind}.${payload}`)}`; }
function unseal<T extends OrderSession>(kind: string, token?: string): T | null {
  if (!token) return null;
  try { const [payload, signature, extra] = token.split('.'); if (!payload || !signature || extra || !equalHex(signature,hmac(config().secret,`${kind}.${payload}`))) return null;
    const parsed = JSON.parse(Buffer.from(payload,'base64url').toString()) as T;
    return parsed.exp > Date.now() && parsed.mode === config().mode && /^order_[A-Za-z0-9]+$/.test(parsed.orderId) && Number.isSafeInteger(parsed.amount) ? parsed : null;
  } catch { return null; }
}
export async function getOrder() { return unseal<OrderSession>('order',(await cookies()).get(ORDER_COOKIE)?.value); }
export async function getReceipt() { const r = unseal<Receipt>('receipt',(await cookies()).get(RECEIPT_COOKIE)?.value); return r && /^pay_[A-Za-z0-9]+$/.test(r.paymentId) ? r : null; }
const cookieOptions = { httpOnly:true, secure: process.env.NODE_ENV === 'production', sameSite:'lax' as const, path:'/', maxAge: 7*86400 };
export function orderResponse(order: OrderSession) { const res = NextResponse.json({ orderId:order.orderId, amount:order.amount, currency:CURRENCY, key:config().key, mode:order.mode }, {headers:{'Cache-Control':'no-store'}}); res.cookies.set(ORDER_COOKIE,seal('order',order),cookieOptions); return res; }
export function receiptResponse(receipt: Receipt) { const res = NextResponse.json({status:'paid', redirect:'/thank-you'}, {headers:{'Cache-Control':'no-store'}}); res.cookies.set(RECEIPT_COOKIE,seal('receipt',receipt),cookieOptions); return res; }
export function checkOrigin(req: Request) { const origin = req.headers.get('origin'); const allowed = [new URL(req.url).origin, process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/,'')]; if (!origin || !allowed.includes(origin)) throw new PaymentError('Request origin not allowed.',403); }
export function errorResponse(e: unknown) { if (!(e instanceof PaymentError)) console.error('Razorpay request failed', e instanceof Error ? e.message : 'Unknown error'); return NextResponse.json({ error:e instanceof PaymentError ? e.message : 'Payment service unavailable. Please try again; do not pay twice.' }, { status:e instanceof PaymentError ? e.status : 502, headers:{'Cache-Control':'no-store'} }); }
async function api<T>(path: string, body?: object): Promise<T> {
  const {key,secret} = config();
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {method:body?'POST':'GET',headers:{Authorization:`Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`, 'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store',signal:AbortSignal.timeout(15000)});
  if (!res.ok) throw new PaymentError('Unable to contact payment provider. Please retry or check payment status.',502);
  return await res.json() as T;
}
export async function createOrder(details: {name:string;email:string;contact:string}): Promise<OrderSession> {
  const order = await api<Order>('/orders',{amount:COURSE_AMOUNT,currency:CURRENCY,receipt:`course_${randomUUID().replace(/-/g,'').slice(0,24)}`,notes:{course:'3D Printing Millionaire',customer_name:details.name,customer_email:details.email,customer_contact:details.contact}});
  if (!/^order_[A-Za-z0-9]+$/.test(order.id) || order.amount !== COURSE_AMOUNT || order.currency !== CURRENCY) throw new PaymentError('Unexpected order response.',502);
  return {orderId:order.id,amount:order.amount,mode:config().mode,exp:Date.now()+7*86400000};
}
function toReceipt(order:OrderSession,p:Payment): Receipt | null { return p.order_id===order.orderId && p.amount===order.amount && p.currency===CURRENCY && p.status==='captured' && p.captured===true && !p.amount_refunded && /^pay_[A-Za-z0-9]+$/.test(p.id) ? {...order,paymentId:p.id,paidAt:p.created_at*1000,exp:Date.now()+7*86400000} : null; }
export async function orderStatus(order:OrderSession): Promise<{receipt:Receipt|null;pending:boolean;closed:boolean}> { const data=await api<{items:Payment[]}>(`/orders/${order.orderId}/payments`); const payments=data.items || []; const receipt=payments.map(p=>toReceipt(order,p)).find(Boolean) || null; return {receipt,pending:payments.some(p=>p.status==='authorized'||p.status==='created'),closed:payments.some(p=>p.status==='captured'||p.status==='refunded')&&!receipt}; }
export async function verifyPayment(order:OrderSession, data:Record<string,unknown>) {
  const id=data.razorpay_payment_id; const sig=data.razorpay_signature;
  if (data.razorpay_order_id!==order.orderId || typeof id!=='string' || !/^pay_[A-Za-z0-9]+$/.test(id) || typeof sig!=='string' || !equalHex(sig,hmac(config().secret,`${order.orderId}|${id}`))) throw new PaymentError('Payment signature could not be verified. Check payment status before retrying.',400);
  const payment=await api<Payment>(`/payments/${id}`); return toReceipt(order,payment);
}
