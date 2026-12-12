import { NextResponse } from 'next/server';
import { checkOrigin,errorResponse,getOrder,orderStatus,receiptResponse } from '@/lib/razorpay';
export const runtime='nodejs';
export async function POST(req:Request){try{checkOrigin(req);const order=await getOrder();if(!order)return NextResponse.json({status:'no_order'},{headers:{'Cache-Control':'no-store'}});const state=await orderStatus(order);return state.receipt?receiptResponse(state.receipt):NextResponse.json({status:state.pending?'pending':state.closed?'closed':'unpaid'},{headers:{'Cache-Control':'no-store'}});}catch(e){return errorResponse(e);}}
