// Set this address to enable the email draft form.
const email = "";
function compose(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
  location.href =
    "mailto:" +
    email +
    "?subject=Photography%20inquiry&body=" +
    encodeURIComponent(message);
}
export default function Contact() {
  return (
    <section className="wrap section page-head prose">
      <h1>Contact</h1>
      <p className="lede">
        For photography inquiries, include the kind of shoot, your preferred
        date, and the location.
      </p>
      {email ? (
        <form onSubmit={compose}>
          <label>
            Name
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Project details
            <textarea name="message" rows={6} required />
          </label>
          <button className="button">Open email draft ↗</button>
        </form>
      ) : (
        <p className="muted">Contact details are pending.</p>
      )}
    </section>
  );
}
