import {
  MessageSquareText,
  BrainCircuit,
  ShieldCheck
} from 'lucide-react';

import './HowItWorks.css';

function HowItWorks() {

  const steps = [
    {
      id: 1,
      icon: MessageSquareText,
      title: 'Enter Message',
      description:
        'Paste a suspicious SMS, WhatsApp message or payment request.'
    },
    {
      id: 2,
      icon: BrainCircuit,
      title: 'Analyze Message',
      description:
        'Identify potential fraud indicators and suspicious patterns in the message.'
    },
    {
      id: 3,
      icon: ShieldCheck,
      title: 'Review Results',
      description:
        'Understand the warning signs, potential risks and recommended next steps.'
    }
  ];

  return (
    <section className="how-section" id="how-it-works">

      <div className="how-heading">

        <h2>How AI Fraud Shield Works</h2>

        <p>
          Three simple steps to understand suspicious messages.
        </p>

      </div>

      <div className="steps-container">

        {steps.map((step) => {

          const Icon = step.icon;

          return (
            <div className="step-card" key={step.id}>

              <div className="step-icon">
                <Icon size={32} />
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default HowItWorks;