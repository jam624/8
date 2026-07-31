import { useNavigate } from 'react-router-dom';

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-gray-800 mb-2.5">{title}</h2>
      <div className="text-sm text-gray-600 leading-relaxed space-y-2.5">{children}</div>
    </div>
  );
}

export default function TermsOfService() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-5 h-16">
          <div onClick={() => navigate('/')} className="flex items-center gap-2.5 font-extrabold text-gray-800 cursor-pointer">
            <div className="w-9 h-9 rounded-lg bg-green text-white flex items-center justify-center"><i className="fas fa-graduation-cap"></i></div>
            Schooly
          </div>
          <button onClick={() => window.close()} className="text-sm text-gray-500 hover:text-gray-800"><i className="fas fa-times mr-1.5"></i>Close</button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-12">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: January 2026</p>

        <Section title="1. Agreement to Terms">
          <p>By registering a school on Schooly ("the Platform"), you agree to these Terms of Service. If you do not agree, please do not register or use the Platform.</p>
        </Section>

        <Section title="2. Subscription Plans">
          <p>Schooly offers two subscription plans:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Termly Plan</strong> — ₦50,000, covering one full term (5 months) of access from the date of successful payment.</li>
            <li><strong>Annual Plan</strong> — ₦150,000, covering one full academic session (12 months) of access from the date of successful payment.</li>
          </ul>
          <p>Both plans require payment in full before access is activated. There is no free trial period on either plan.</p>
        </Section>

        <Section title="3. Payments and Verification">
          <p>Payments are made via Paystack, Flutterwave, or direct bank transfer. Card payments are verified automatically by the payment processor. Bank transfer payments are verified manually against our bank records, which may take longer to confirm; your account will be activated once the transfer is confirmed.</p>
          <p>You are responsible for ensuring payment details (amount, account, reference) are entered correctly. Schooly is not responsible for payments sent to incorrect accounts due to user error.</p>
        </Section>

        <Section title="4. No Refund Policy">
          <p><strong>All payments made to Schooly are final and non-refundable</strong>, including but not limited to:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Termly and Annual subscription fees, once payment has been verified and access has been activated.</li>
            <li>Partial terms or partial subscription periods — we do not offer prorated refunds for cancelling partway through a paid term or year.</li>
            <li>Change of mind, change of school management, or discontinued use of the Platform.</li>
          </ul>
          <p>If you believe you were charged in error (e.g. duplicate payment), contact support within 7 days of the transaction and we will investigate in good faith.</p>
        </Section>

        <Section title="5. Renewals">
          <p>Subscriptions do not renew automatically. Near the end of your term or academic session, you will be prompted to make a new payment to continue uninterrupted access. If payment is not received by the renewal date, access to your school's management dashboard may be suspended until payment is made; your public school website may remain visible during this period.</p>
        </Section>

        <Section title="6. Your School's Website & Subdomain">
          <p>Upon registration, your school is assigned a unique web address (subdomain) on the Platform's domain (e.g. <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs">yourschool.schooly.ng</code>). You may customize the content of this page through the Website Builder. Schooly reserves the right to reclaim a subdomain that is inactive, abusive, or in violation of these Terms.</p>
        </Section>

        <Section title="7. Acceptable Use">
          <p>You agree not to use the Platform to store or publish false, defamatory, or unlawful content, to misrepresent your institution, or to attempt to access data belonging to another school registered on the Platform.</p>
        </Section>

        <Section title="8. Data & Student Records">
          <p>You are responsible for the accuracy of student, staff, and academic data you enter. See our <a href="/privacy" className="text-green font-semibold">Privacy Policy</a> for how this data is stored and protected.</p>
        </Section>

        <Section title="9. Changes to These Terms">
          <p>We may update these Terms from time to time. Continued use of the Platform after changes take effect constitutes acceptance of the revised Terms.</p>
        </Section>

        <Section title="10. Contact">
          <p>Questions about these Terms can be sent to <a href="mailto:support@schooly.ng" className="text-green font-semibold">support@schooly.ng</a>.</p>
        </Section>
      </div>
    </div>
  );
}
