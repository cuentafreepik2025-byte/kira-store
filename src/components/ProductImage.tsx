/* eslint-disable @next/next/no-img-element */
'use client';
import { useState } from 'react';
export default function ProductImage({ src, alt }: { src?: string; alt: string }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <div className="ph" role="img" aria-label={alt}><span>Foto demostrativa</span></div>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className="photo" />;
}
