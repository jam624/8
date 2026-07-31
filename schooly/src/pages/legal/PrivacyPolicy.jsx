import { useNavigate } from 'react-router-dom';

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-bold text-gray-800 mb-2.5">{title}</h2>
      <div className="text-sm text-gray-600 leading-relaxed space-y-2.5">{children}</div>
    </div>
  );
}

export default function PrivacyPolicy() {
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
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-10">Last updated: January 2026</p>

        <Section title="1. Information We Collect">
          <p>When you register a school, we collect information you provide directly: school name and address, administrator contact details, and payment confirmation details. Once your school is active, your staff may enter student records (names, contact details, academic and attendance records) and staff records.</p>
        </Section>

        <Section title="2. How We Use Information">
          <ul className="list-disc pl-5 space-y-1">
            <li>To provide and operate your school's management dashboard and public website.</li>
            <li>To verify payments and manage your subscription.</li>
            <li>To communicate with your school's administrator about account status, renewals, and support.</li>
            <li>To improve the Platform's features and reliability.</li>
          </ul>
        </Section>

        <Section title="3. Data Isolation Between Schools">
          <p>Each school's data is logically separated from every other school on the Platform. Staff, students, and administrators of one school cannot access another school's records through normal use of the Platform.</p>
        </Section>

        <Section title="4. Student Data">
          <p>Student records entered by your school (names, results, attendance, fee status) are controlled by your school, not by Schooly. Your school is responsible for ensuring it has appropriate consent from parents/guardians to store this information, in line with applicable Nigerian data protection law (NDPR).</p>
        </Section>

        <Section title="5. Data Storage & Security">
          <p>Data is stored on secured servers with access restricted to authorized personnel. We use industry-standard measures to protect against unauthorized access, but no system can be guaranteed 100% secure.</p>
        </Section>

        <Section title="6. Payment Information">
          <p>Card payments are processed directly by Paystack or Flutterwave — Schooly does not store your card details. Bank transfer payments are matched manually against bank statements for verification purposes.</p>
        </Section>

        <Section title="7. Data Retention">
          <p>We retain school data for as long as your account remains registered on the Platform. If your subscription lapses, data is retained for a reasonable period in case you renew, after which it may be archived or deleted.</p>
        </Section>

        <Section title="8. Your Rights">
          <p>School administrators may request a copy of their school's data, or request deletion of their account and associated data, by contacting <a href="mailto:privacy@schooly.ng" className="text-green font-semibold">privacy@schooly.ng</a>.</p>
        </Section>

        <Section title="9. Changes to This Policy">
          <p>We may update this Privacy Policy from time to time. Material changes will be communicated to school administrators.</p>
        </Section>

        <Section title="10. Contact">
          <p>Questions about this Privacy Policy can be sent to <a href="mailto:privacy@schooly.ng" className="text-green font-semibold">privacy@schooly.ng</a>.</p>
        </Section>
      </div>
    </div>
  );
}
