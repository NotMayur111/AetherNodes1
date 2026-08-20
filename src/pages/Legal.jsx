import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileText, AlertCircle } from 'lucide-react';

const content = {
  terms: {
    title: 'Terms of Service',
    sections: [
      { h: '1. Acceptance of Terms', p: 'By accessing and using the AETHERNODES platform, you agree to be bound by these Terms of Service. If you do not agree, you may not use our services.' },
      { h: '2. Service Description', p: 'AETHERNODES provides Minecraft server hosting services. We reserve the right to modify or discontinue any service at any time with reasonable notice.' },
      { h: '3. User Responsibilities', p: 'You are responsible for all activity under your account and must comply with all applicable laws. You may not use services to distribute malware or engage in abusive behavior.' },
      { h: '4. Payments', p: 'Fees are billed in advance on a recurring basis. You authorize us to charge your selected payment method for all applicable fees.' },
      { h: '5. Termination', p: 'We may suspend or terminate your account if you violate these terms. You may cancel your subscription at any time from your dashboard.' },
      { h: '6. Limitation of Liability', p: 'Our services are provided "as is." We are not liable for indirect, incidental, or consequential damages arising from the use of our services.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: '1. Information We Collect', p: 'We collect account information (name, email), billing information, and usage data necessary to provide our services.' },
      { h: '2. How We Use Information', p: 'We use your information to operate the platform, process payments, provide support, and improve our services.' },
      { h: '3. Data Sharing', p: 'We do not sell your personal data. We may share data with service providers who help us operate the platform, under appropriate confidentiality obligations.' },
      { h: '4. Data Security', p: 'We implement reasonable security measures to protect your data. However, no method of transmission is completely secure.' },
      { h: '5. Your Rights', p: 'You may access, correct, or request deletion of your personal data by contacting support.' },
    ],
  },
  refund: {
    title: 'Refund Policy',
    sections: [
      { h: '1. Refund Eligibility', p: 'We offer a refund within the first 72 hours of a new subscription if your server has not been significantly used.' },
      { h: '2. Non-Refundable Items', p: 'Renewals, add-on purchases, and services that have been actively used beyond the trial period are generally non-refundable.' },
      { h: '3. How to Request', p: 'To request a refund, open a support ticket under the "billing" category with your order details.' },
      { h: '4. Processing Time', p: 'Approved refunds are processed within 7 business days to the original payment method.' },
    ],
  },
  cancellation: {
    title: 'Cancellation Policy',
    sections: [
      { h: '1. Cancelling a Subscription', p: 'You can cancel your subscription at any time from your dashboard. Cancellation stops future renewals but does not automatically refund the current period.' },
      { h: '2. Effect of Cancellation', p: 'Your server remains active until the end of the current billing period, after which it will be suspended and eventually deleted.' },
      { h: '3. Data Retention', p: 'We retain your server data for 14 days after cancellation to allow for reactivation, after which it is permanently deleted.' },
    ],
  },
  sla: {
    title: 'Service Level Agreement',
    sections: [
      { h: '1. Uptime Commitment', p: 'We target 99.9% uptime for our services, excluding scheduled maintenance.' },
      { h: '2. Scheduled Maintenance', p: 'We will provide reasonable notice for scheduled maintenance that may affect service availability.' },
      { h: '3. Service Credits', p: 'If we fail to meet the uptime target due to our fault, eligible customers may request service credits as described in this agreement.' },
      { h: '4. Exclusions', p: 'Downtime caused by factors outside our control, including user error or third-party issues, is excluded from uptime calculations.' },
    ],
  },
  'acceptable-use': {
    title: 'Acceptable Use Policy',
    sections: [
      { h: '1. Permitted Use', p: 'You may use our services for lawful Minecraft server hosting. You are responsible for the content hosted on your server.' },
      { h: '2. Prohibited Activities', p: 'You may not use services to distribute malware, send spam, host illegal content, attack other networks, or violate intellectual property rights.' },
      { h: '3. Enforcement', p: 'Violations may result in immediate suspension or termination without notice. We may report illegal activity to authorities.' },
      { h: '4. Reporting Abuse', p: 'To report abuse of our services, contact our abuse team via the support center.' },
    ],
  },
};

export default function Legal() {
  const { type } = useParams();
  const doc = content[type];

  if (!doc) {
    return (
      <div className="py-20 text-center">
        <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-heading font-600 text-xl">Document not found</h1>
        <Link to="/" className="text-sm text-primary hover:text-accent mt-4 inline-block">Back to home</Link>
      </div>
    );
  }

  return (
    <div className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <FileText className="w-6 h-6 text-primary" />
          <h1 className="font-heading font-700 text-2xl sm:text-3xl">{doc.title}</h1>
        </div>
        <div className="glass border border-border rounded-2xl p-6 sm:p-8 space-y-6">
          {doc.sections.map((s, i) => (
            <div key={i}>
              <h2 className="font-heading font-600 text-base mb-2">{s.h}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 border border-yellow-500/30 bg-yellow-500/5 rounded-xl flex gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground">This is placeholder legal content for demonstration. It must be reviewed and approved by a qualified legal professional before use on a live site.</p>
        </div>
      </div>
    </div>
  );
}