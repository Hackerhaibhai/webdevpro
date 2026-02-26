'use client';

import { useEffect, useState } from 'react';

export function PwaPrompt() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
    setShow(true);
  }, []);

  if (!show) return null;
  return <div className="fixed bottom-20 right-3 rounded-lg bg-brand px-3 py-2 text-white">Install ZappoCart for faster access</div>;
}
