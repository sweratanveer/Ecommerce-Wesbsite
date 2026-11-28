export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-charcoal-950 text-charcoal-100">

      {/* Header */}
      <section className="border-b border-gold-500/20">
        <div className="max-w-5xl mx-auto px-6 py-16">

          <p className="text-gold-500 text-xs tracking-[0.35em] uppercase mb-4">
            SCENT HAVEN
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif text-charcoal-50">
            Privacy Policy
          </h1>

          <p className="mt-5 text-charcoal-400 text-sm">
            Your privacy is important to us. This Privacy Policy explains
            how SCENT HAVEN collects, uses, and protects your information.
          </p>

          <p className="mt-3 text-charcoal-500 text-xs">
            Last updated: August 14, 2026
          </p>

        </div>
      </section>


      {/* Privacy Content */}
      <section className="max-w-5xl mx-auto px-6 py-14">

        <div className="space-y-12">

          {/* 1 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              1. Information We Collect
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              When you use SCENT HAVEN, we may collect information that you
              provide directly to us, such as your name, email address,
              shipping address, phone number, and order information.
            </p>
          </section>


          {/* 2 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              2. How We Use Your Information
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base mb-4">
              We may use the information we collect to:
            </p>

            <ul className="list-disc pl-6 space-y-2 text-charcoal-300 text-sm sm:text-base">
              <li>Process and manage your orders.</li>
              <li>Provide customer support.</li>
              <li>Communicate with you about your orders.</li>
              <li>Improve our website and shopping experience.</li>
              <li>Protect our website from fraud and unauthorized activity.</li>
            </ul>
          </section>


          {/* 3 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              3. Account Information
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              If you create an account on SCENT HAVEN, you are responsible
              for keeping your account credentials secure. Please notify us
              if you believe your account has been accessed without
              authorization.
            </p>
          </section>


          {/* 4 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              4. Payment Information
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              Payment information may be processed through secure third-party
              payment services. SCENT HAVEN does not intentionally store
              complete payment card details on its own servers.
            </p>
          </section>


          {/* 5 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              5. Cookies
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              Our website may use cookies and similar technologies to
              remember preferences, maintain sessions, improve functionality,
              and understand how visitors use the website.
            </p>
          </section>


          {/* 6 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              6. Data Security
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              We take reasonable measures to protect your personal
              information from unauthorized access, alteration, disclosure,
              or destruction. However, no method of transmission over the
              internet can be guaranteed to be completely secure.
            </p>
          </section>


          {/* 7 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              7. Third-Party Services
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              Our website may use third-party services for payment processing,
              analytics, communication, hosting, or other functionality.
              These services may process information according to their own
              privacy policies.
            </p>
          </section>


          {/* 8 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              8. Your Privacy Rights
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              Depending on applicable laws, you may have rights to access,
              correct, update, or request deletion of your personal
              information. You may contact us if you would like to make
              such a request.
            </p>
          </section>


          {/* 9 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              9. Children&apos;s Privacy
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              SCENT HAVEN is not intended to knowingly collect personal
              information from children. If you believe a child has provided
              us with personal information, please contact us so that we can
              take appropriate action.
            </p>
          </section>


          {/* 10 */}
          <section>
            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              10. Changes to This Privacy Policy
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              We may update this Privacy Policy from time to time. Any
              changes will be posted on this page with an updated revision
              date.
            </p>
          </section>


          {/* Contact */}
          <section
            className="
              rounded-2xl
              border
              border-gold-500/20
              bg-charcoal-900
              p-7
              sm:p-9
            "
          >

            <h2 className="text-2xl font-serif text-gold-500 mb-4">
              Contact Us
            </h2>

            <p className="text-charcoal-300 leading-7 text-sm sm:text-base">
              If you have any questions about this Privacy Policy or how
              your information is handled, please contact SCENT HAVEN
              through the contact information provided on our website.
            </p>

          </section>

        </div>

      </section>


      {/* Back to Home */}
      <div className="max-w-5xl mx-auto px-6 pb-16">

        <a
          href="/"
          className="
            inline-flex
            items-center
            px-6
            py-3
            rounded-full
            bg-gold-500
            text-black
            text-sm
            font-medium
            hover:bg-gold-400
            transition
          "
        >
          ← Back to Home
        </a>

      </div>

    </main>
  );
}