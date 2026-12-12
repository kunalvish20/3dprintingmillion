import { NextResponse } from 'next/server';
import { checkOrigin, errorResponse, getOrder, PaymentError, receiptResponse, verifyPayment } from '@/lib/razorpay';
export const runtime='nodejs';
export async function POST(req:Request){try{checkOrigin(req);const order=await getOrder();if(!order)throw new PaymentError('Order session expired. Contact the seller with your payment reference.',409);const receipt=await verifyPayment(order,await req.json());return receipt?receiptResponse(receipt):NextResponse.json({status:'pending'},{status:202,headers:{'Cache-Control':'no-store'}});}catch(e){return errorResponse(e);}}
