import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Shipping & Delivery | SCENT HAVEN', description: 'SCENT HAVEN shipping and delivery information.' };
export default function ShippingPage() { return <main className="min-h-screen px-4 sm:px-6 py-12 sm:py-16"><div className="max-w-4xl mx-auto">
  <p className="text-gold-500 uppercase tracking-[0.3em] text-xs mb-3">Customer Care</p><h1 className="text-4xl md:text-5xl font-serif text-charcoal-50 mb-8">Shipping & Delivery</h1>
  <div className="card-dark p-6 space-y-5 text-charcoal-300 leading-8">
    <p>We aim to get every SCENT HAVEN order to you as quickly and safely as possible, wherever you are.</p>
    <h2 className="text-xl text-charcoal-50 font-serif">Delivery details</h2><ul className="list-disc pl-5 space-y-2"><li>Orders are typically processed within 1-2 business days.</li><li>Standard delivery takes 3-5 business days depending on your location.</li><li>Free delivery is available on orders up to 3000 Rupees.</li><li>You will receive updates on your order status once it has been dispatched.</li></ul>
    <h2 className="text-xl text-charcoal-50 font-serif">Tracking your order</h2><p>You can check the status of your order anytime from the Track Order page, or contact us through WhatsApp with your order number for assistance.</p>
  </div>
</div></main>; }