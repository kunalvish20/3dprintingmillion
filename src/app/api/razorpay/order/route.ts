import { checkOrigin, config, createOrder, errorResponse, getOrder, orderResponse, orderStatus, PaymentError, receiptResponse } from '@/lib/razorpay';
import { COURSE_AMOUNT } from '@/config/payment';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  try {
    checkOrigin(req); config();
    const body = await req.json();
    const name=typeof body.name==='string'?body.name.trim():'';
    const email=typeof body.email==='string'?body.email.trim():'';
    const contact=typeof body.contact==='string'?body.contact.replace(/\s|-/g,''):'';
    if (name.length<2 || name.length>100 || email.length>150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^(?:\+91)?[6-9]\d{9}$/.test(contact)) throw new PaymentError('Enter a valid name, email and Indian mobile number.');
    const existing=await getOrder();
    if(existing){const state=await orderStatus(existing); if(state.receipt)return receiptResponse(state.receipt); if(state.pending||state.closed)throw new PaymentError('A previous payment needs reconciliation. Check status or contact the seller before paying again.',409); if(existing.amount===COURSE_AMOUNT)return orderResponse(existing);}
    return orderResponse(await createOrder({name,email,contact}));
  }catch(e){return errorResponse(e);}
}
