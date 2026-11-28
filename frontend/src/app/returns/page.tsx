import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Returns & Exchange | SCENT HAVEN', description: 'SCENT HAVEN returns and exchanges policy.' };
export default function ReturnsPage() { return <main className="min-h-screen px-4 sm:px-6 py-12 sm:py-16"><div className="max-w-4xl mx-auto">
  <p className="text-gold-500 uppercase tracking-[0.3em] text-xs mb-3">Customer Care</p><h1 className="text-4xl md:text-5xl font-serif text-charcoal-50 mb-8">Returns & Exchange</h1>
  <div className="card-dark p-6 space-y-5 text-charcoal-300 leading-8">
    <p>We want you to be happy with your purchase. Return or exchange requests should be raised promptly after delivery and must meet our product eligibility requirements.</p>
    <h2 className="text-xl text-charcoal-50 font-serif">General conditions</h2><ul className="list-disc pl-5 space-y-2"><li>Products should be unused and in original condition.</li><li>Original packaging, tags and accessories should be retained where applicable.</li><li>Perfumes and personal-use products may be subject to hygiene restrictions once opened.</li><li>Damaged or incorrect items should be reported as soon as possible with supporting photos.</li></ul>
    <h2 className="text-xl text-charcoal-50 font-serif">Requesting help</h2><p>Contact SCENT HAVEN through the Contact Us page or WhatsApp with your order number and the reason for your request.</p>
  </div>
</div></main>; }
