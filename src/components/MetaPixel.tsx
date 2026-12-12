'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
type Fbq = ((...args: unknown[]) => void) & {callMethod?: (...args: unknown[])=>void; queue?:unknown[][]; push?: Fbq; loaded?:boolean; version?:string};
declare global { interface Window {fbq?:Fbq; _fbq?:Fbq} }
const PIXEL='1114141651676309';
let initialized=false, lastPath='', checkoutTracked=false;
const sent = new Set<string>();
function bootstrap() {
  if(typeof window==='undefined' || process.env.NEXT_PUBLIC_META_PIXEL_ENABLED==='false') return null;
  if(!window.fbq){const fn: Fbq = (...args:unknown[])=>{if(fn.callMethod)fn.callMethod(...args);else fn.queue!.push(args);};fn.queue=[];fn.push=fn;fn.loaded=true;fn.version='2.0';window.fbq=fn;window._fbq=fn;const script=document.createElement('script');script.async=true;script.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(script);}
  if(!initialized){window.fbq('init',PIXEL);initialized=true;}
  return window.fbq;
}
function pageview(path:string){const fbq=bootstrap(); if(fbq && lastPath!==path){lastPath=path;checkoutTracked=false;fbq('trackSingle',PIXEL,'PageView');}return fbq;}
export function trackInitiateCheckout(){const fbq=bootstrap();if(fbq&&!checkoutTracked){checkoutTracked=true;fbq('trackSingle',PIXEL,'InitiateCheckout');}}
export function MetaPixel(){const path=usePathname();useEffect(()=>{if(path==='/thank-you'&&new URLSearchParams(location.search).get('preview')==='1'){lastPath='';return;} pageview(path);if(path==='/payment')trackInitiateCheckout();},[path]);return null;}
export function PurchasePixel({paymentId,amount,live}:{paymentId:string;amount:number;live:boolean}){useEffect(()=>{if(!live)return;const fbq=pageview('/thank-you');if(!fbq)return;const key=`rpm_purchase_${paymentId}`;if(sent.has(key))return;try{if(localStorage.getItem(key))return;}catch{}sent.add(key);fbq('trackSingle',PIXEL,'Purchase',{value:amount/100,currency:'INR'},{eventID:paymentId});try{localStorage.setItem(key,'1');}catch{}},[paymentId,amount,live]);return null;}
