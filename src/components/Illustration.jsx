import React from 'react';

// la partie gauche des pages connexion et inscription
export default function Illustration() {
  return (
    <section className="auth-image">
      <div className="logo">Fekretna</div>
      <svg viewBox="0 0 400 300" aria-hidden="true">
        <g transform="rotate(-14 130 90)">
          <rect x="85" y="30" width="95" height="130" rx="8" fill="#E88CA4" />
        </g>
        <g transform="rotate(12 270 90)">
          <rect x="222" y="26" width="95" height="130" rx="8" fill="#C23D6B" />
        </g>
        <rect x="148" y="8" width="104" height="150" rx="8" fill="#FDE9EF" />
        <path d="M166 40h68M166 62h68M166 84h42" stroke="#C23D6B" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 128h280l24 34H36z" fill="#E88CA4" />
        <rect x="36" y="162" width="328" height="126" rx="8" fill="#F2B8C6" />
        <path d="M176 238l24-24 24 24" fill="none" stroke="#8A1F4B" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div>
        <p className="slogan">Proposez. Votez. Suivez la décision.</p>
        <p>Marketing, Support, Sales, RH et Finance au même endroit.</p>
      </div>
    </section>
  );
}
