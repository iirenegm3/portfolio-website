export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <h3 className="mb-8 text-3xl font-semibold">Contact</h3>

      <div className="space-y-4 text-lg text-neutral-300">
        <p>Email: irene.gil.engineer@gmail.com</p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/iirenegm/"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            linkedin.com/in/iirenegm
          </a>
        </p>
        <p>Spain, open to remote opportunities</p>
      </div>
    </section>
  );
}