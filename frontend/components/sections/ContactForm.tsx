'use client';

import { useState, type FormEvent } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppLink, KANPUR_ZONES } from '@/config/seo';

export function ContactForm() {
  const [name, setName] = useState('');
  const [area, setArea] = useState(KANPUR_ZONES[0].name);
  const [message, setMessage] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const [submittedText, setSubmittedText] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const composed = `Hi Vape Shop Kanpur, my name is ${name.trim() || 'Customer'} from ${area}, Kanpur. ${
      message.trim() || 'I would like to inquire about product availability and express delivery.'
    }`;
    setSubmittedText(composed);
    setSubmittedUrl(buildWhatsAppLink(composed));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-rose-900/40 bg-[#120b0e] p-5 sm:p-6"
    >
      <h2 className="text-lg font-extrabold text-white">Quick Order &amp; Inquiry</h2>
      <p className="mt-1 text-xs text-zinc-400">
        Fill in your Kanpur area and device query to generate a ready WhatsApp order
        message.
      </p>

      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-zinc-200"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="mt-1 w-full rounded-xl border border-rose-900/50 bg-[#0a0608] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-area"
            className="block text-xs font-semibold text-zinc-200"
          >
            Kanpur Delivery Area
          </label>
          <select
            id="contact-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1 w-full rounded-xl border border-rose-900/50 bg-[#0a0608] px-3.5 py-2 text-xs text-white focus:border-rose-500 focus:outline-none"
          >
            {KANPUR_ZONES.map((z) => (
              <option key={z.name} value={z.name}>
                {z.name} ({z.etaRange})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-zinc-200"
          >
            Product / Question
          </label>
          <textarea
            id="contact-message"
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. IGET Move B50000 Blueberry Ice availability..."
            className="mt-1 w-full rounded-xl border border-rose-900/50 bg-[#0a0608] px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#be123c] px-4 py-2.5 text-xs font-bold text-white hover:from-[#9f1239] hover:to-[#e11d48] transition-all"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Prepare WhatsApp Inquiry</span>
        </button>

        {submittedUrl && (
          <div className="rounded-xl border border-rose-700/60 bg-[#1a0a10] p-3.5 text-xs text-zinc-200">
            <p className="font-semibold text-rose-300">
              Your inquiry is ready! Click below to send directly on WhatsApp:
            </p>
            <a
              href={submittedUrl}
              data-whatsapp-link=""
              data-whatsapp-text={submittedText}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#800020] px-3.5 py-1.5 font-bold text-white hover:bg-[#9f1239]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open WhatsApp Chat</span>
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
