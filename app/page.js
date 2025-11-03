const emailContent = {
  greeting: "Dear David,",
  body: [
    "I hope this message finds you in good spirits.",
    "I have had the opportunity to discuss your case with our senior management team, and they have raised an important consideration regarding the insurance claim.",
    "Specifically, they would like clarification on the matter of liability in the event that one of your renters is involved in an accident.",
    "The question of responsibility for the claim amount in such circumstances requires careful consideration.",
    "Our management team is currently reviewing this aspect of your case, and I shall be in touch with you directly once we have reached a conclusion.",
    "Please be assured that I will keep you informed of any developments and will provide you with further updates as soon as they become available."
  ],
  closing: "Kind regards"
};

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Client Communication</p>
          <h1>Liability Clarification Update</h1>
          <p className="subtitle">
            A polished email ready to reassure and inform your client with clarity and warmth.
          </p>
        </div>
      </section>

      <section className="email-preview">
        <div className="email-card">
          <header className="email-header">
            <div className="avatar">D</div>
            <div>
              <h2>David Anderson</h2>
              <p className="timestamp">Sent today • 2:35 PM</p>
            </div>
          </header>

          <article className="email-body">
            <p className="email-greeting">{emailContent.greeting}</p>
            {emailContent.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p className="email-closing">{emailContent.closing}</p>
          </article>

          <footer className="email-footer">
            <div>
              <p className="signature-name">Samantha Lee</p>
              <p className="signature-role">Client Relations | Meridian Insurance Group</p>
            </div>
            <div className="footer-actions">
              <button className="btn btn-primary">Send Email</button>
              <button className="btn btn-secondary">Download PDF</button>
            </div>
          </footer>
        </div>
      </section>
    </main>
  );
}
