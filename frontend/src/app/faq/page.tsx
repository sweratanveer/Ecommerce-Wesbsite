import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | SCENT HAVEN',
  description: 'Frequently asked questions about SCENT HAVEN products, orders, delivery and returns.',
};

const faqs = [
  ['How can I place an order?', 'Browse our products, open a product, add it to your cart and continue to checkout. You will need an account to complete an order.'],
  ['Can I track my order?', 'Yes. Sign in and open Orders from the sidebar to view your order status and order history.'],
  ['What payment methods are available?', 'Cash on Delivery is currently available. Online payment will be added after the payment gateway credentials are configured.'],
  ['How long does delivery take?', 'Delivery timing depends on your location. Your order status is updated as it moves through processing and delivery.'],
  ['Can I return or exchange an item?', 'Please review our Return & Exchange policy before placing your order. Eligible requests should be submitted as soon as possible after delivery.'],
  ['How can I contact SCENT HAVEN?', 'Use our Contact Us page or the WhatsApp button for customer support.'],
];

export default function FAQPage() {
  return <main className="min-h-screen px-4 sm:px-6 py-12 sm:py-16"><div className="max-w-4xl mx-auto">
    <p className="text-gold-500 uppercase tracking-[0.3em] text-xs mb-3">Help Center</p>
    <h1 className="text-4xl md:text-5xl font-serif text-charcoal-50 mb-4">Frequently Asked Questions</h1>
    <p className="text-charcoal-300 mb-10">Everything you need to know about shopping with SCENT HAVEN.</p>
    <div className="space-y-4">{faqs.map(([q,a]) => <details key={q} className="card-dark p-5 group">
      <summary className="cursor-pointer list-none font-medium text-charcoal-100 flex justify-between gap-4">{q}<span className="text-gold-500 group-open:rotate-45 transition">+</span></summary>
      <p className="mt-4 text-sm leading-7 text-charcoal-300">{a}</p>
    </details>)}</div>
  </div></main>;
}
