import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="legal-page">
      <header>
        <div className="container header-grid">
          <Link to="/" className="brand" aria-label="SkillSwap home">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="brand-word">
              Skill<span>Swap</span>
            </span>
          </Link>
          <Link to="/" className="text-link">
            Back home
          </Link>
        </div>
      </header>
      <main>
        <div className="container legal-content">
          <h1>Terms and Conditions</h1>
          <p className="eyebrow">Last updated: December 2026</p>

          <h2>1. Welcome to SkillSwap</h2>
          <p>
            SkillSwap is a peer-to-peer skill exchange platform for business and
            management students at ESC Koléa. By accessing or using SkillSwap,
            you agree to these Terms and Conditions.
          </p>

          <h2>2. Eligibility</h2>
          <p>
            SkillSwap is intended for students enrolled in business and
            management programs. You must be at least 16 years old to use the
            platform. By creating an account, you confirm that you meet these
            requirements.
          </p>

          <h2>3. Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your
            account credentials and for all activities that occur under your
            account. Provide accurate and complete information when setting up
            your profile.
          </p>

          <h2>4. The Exchange (No Money)</h2>
          <p>
            SkillSwap is a money-free barter network. No payments, invoices,
            credits, or financial transactions are permitted or facilitated
            through the platform. Users exchange knowledge, time, and skills on
            a reciprocal basis only.
          </p>

          <h2>5. User Conduct</h2>
          <p>
            You agree not to:
          </p>
          <ul>
            <li>Harass, threaten, or intimidate other users.</li>
            <li>Share false or misleading information about your skills.</li>
            <li>Use the platform for commercial tutoring or paid services.</li>
            <li>Post content that is unlawful, harmful, or infringes on rights of others.</li>
          </ul>

          <h2>6. Meetings and Sessions</h2>
          <p>
            SkillSwap facilitates introductions between students. All sessions
            are arranged directly between users and typically take place on
            campus. Users are responsible for their own safety, punctuality,
            and conduct during exchanges.
          </p>

          <h2>7. Intellectual Property</h2>
          <p>
            You retain ownership of your original coursework and materials.
            By sharing knowledge through SkillSwap, you grant other users a
            non-exclusive, personal license to learn from and use the
            information exchanged for personal, educational purposes only.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            SkillSwap is provided "as is" without warranties of any kind. To
            the fullest extent permitted by law, SkillSwap and its operators
            are not liable for any indirect, incidental, or consequential
            damages arising from your use of the platform or any exchange
            arranged through it.
          </p>

          <h2>9. Termination</h2>
          <p>
            We may suspend or terminate accounts that violate these Terms,
            engage in commercial activity, or compromise the safety of the
            community.
          </p>

          <h2>10. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of
            SkillSwap after changes are posted constitutes acceptance of the
            revised Terms.
          </p>

          <h2>11. Contact</h2>
          <p>
            If you have questions about these Terms, contact us through the
            SkillSwap platform.
          </p>

          <div className="legal-note">
            SkillSwap · ESC Koléa · Zero money. Always.
          </div>
        </div>
      </main>
    </div>
  );
}
