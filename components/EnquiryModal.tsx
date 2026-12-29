'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { ContactForm } from './Contact';

export default function EnquiryModal() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener('open-enquiry', open);
    return () => window.removeEventListener('open-enquiry', open);
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="enquiry-title"
      className="m-auto w-[min(540px,92vw)] rounded-2xl bg-surface text-text1 p-5 sm:p-8 backdrop:bg-black/70">
      <div className="mb-6 flex items-center justify-between">
        <h2 id="enquiry-title" className="text-3xl">Let&apos;s talk</h2>
        <button aria-label="Close enquiry" className="grid size-11 place-items-center hover:text-accent"
          onClick={() => dialog.current?.close()}>
          <X size={22} />
        </button>
      </div>
      <ContactForm />
    </dialog>
  );
}
