import type { Metadata } from 'next';
import PaymentCheckout from '@/components/PaymentCheckout';
import { COURSE_AMOUNT } from '@/config/payment';
import { config } from '@/lib/razorpay';
import './payment.css';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Secure Checkout | 3D Printing Millionaire',robots:{index:false,follow:false},alternates:{canonical:'/payment'}};
export default function Page(){let mode:'test'|'live'|null=null;try{mode=config().mode;}catch{}return <><PaymentCheckout amount={COURSE_AMOUNT} configured={mode!==null} mode={mode}/>{process.env.NEXT_PUBLIC_META_PIXEL_ENABLED!=='false'&&<noscript>{/* eslint-disable-next-line @next/next/no-img-element */}<img alt="" width="1" height="1" style={{display:'none'}} src="https://www.facebook.com/tr?id=1114141651676309&ev=PageView&noscript=1"/></noscript>}</>;}
