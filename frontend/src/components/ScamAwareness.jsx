import {
  Gift,
  QrCode,
  KeyRound,
  Headset,
  Link,
  Wallet,
  ShieldCheck
} from 'lucide-react';

import './ScamAwareness.css';

function ScamAwareness() {

  const scams = [
    {
      id: 1,
      icon: Gift,
      title: 'Fake Cashback',
      description:
        'Fraudulent cashback and reward offers that request payments or personal information.',
      tip: 'Verify reward offers through the official app.',
      color: '#dc2626',
      background: '#fef2f2'
    },
    {
      id: 2,
      icon: QrCode,
      title: 'QR Code Scams',
      description:
        'Misleading QR codes presented as a way to receive money.',
      tip: 'You do not need to enter a UPI PIN to receive money.',
      color: '#ea580c',
      background: '#fff7ed'
    },
    {
      id: 3,
      icon: KeyRound,
      title: 'OTP Fraud',
      description:
        'Attempts to obtain sensitive verification codes or payment credentials.',
      tip: 'Never share your OTP or UPI PIN.',
      color: '#7c3aed',
      background: '#f5f3ff'
    },
    {
      id: 4,
      icon: Headset,
      title: 'Fake Customer Support',
      description:
        'Scammers impersonate customer support representatives.',
      tip: 'Contact support using the official website or app.',
      color: '#2563eb',
      background: '#eff6ff'
    },
    {
      id: 5,
      icon: Link,
      title: 'Phishing Links',
      description:
        'Deceptive links designed to collect personal or financial information.',
      tip: 'Avoid opening links from unverified sources.',
      color: '#e11d48',
      background: '#fff1f2'
    },
    {
      id: 6,
      icon: Wallet,
      title: 'Collect Request Scams',
      description:
        'Misleading payment requests that trick users into sending money.',
      tip: 'Always verify the recipient and amount before approving.',
      color: '#059669',
      background: '#ecfdf5'
    }
  ];

  return (
    <section className="scam-section" id="safety">

      <div className="scam-heading">
        <h2>Stay Ahead of Payment Scams</h2>

        <p>
          Recognize common fraud patterns and protect
          yourself from suspicious payment requests.
        </p>
      </div>

      <div className="scam-grid">

        {scams.map((scam) => {

          const Icon = scam.icon;

          return (
            <div className="scam-card" key={scam.id}>

              <div
                className="scam-icon"
                style={{
                  color: scam.color,
                  backgroundColor: scam.background
                }}
              >
                <Icon size={28} />
              </div>

              <h3>{scam.title}</h3>

              <p>{scam.description}</p>

              <div className="scam-tip">
                <ShieldCheck size={18} />
                <span>{scam.tip}</span>
              </div>

            </div>
          );

        })}

      </div>

      <div className="awareness-source">
        Learn more from{' '}
        <a
          href="https://www.npci.org.in/fraud-awareness"
          target="_blank"
          rel="noopener noreferrer"
        >
          NPCI Fraud Awareness
        </a>
      </div>

    </section>
  );
}

export default ScamAwareness;