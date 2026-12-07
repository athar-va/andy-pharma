"use client";

export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href =
      `mailto:sudipnegi27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-fields">
        <div className="contact-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </div>
        <div className="contact-field">
          <label htmlFor="contact-email">Email address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="contact-field contact-field-full">
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" required />
        </div>
        <div className="contact-field contact-field-full">
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows="6" required />
        </div>
      </div>
      <button className="button button-primary contact-submit" type="submit">
        Open email app <span aria-hidden="true">↗</span>
      </button>
      <p className="contact-form-note">
        Your email app will open with your message ready to send.
      </p>
    </form>
  );
}
