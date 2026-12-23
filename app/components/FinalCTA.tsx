export default function FinalCTA() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-content px-4">
        <div className="rounded-xl bg-white p-8 text-center shadow-soft">
          <h2 className="text-3xl font-bold">Ready to swap care, not cash?</h2>
          <p className="mt-2 text-muted">
            Join the waitlist and grab your 500-point bonus.
          </p>
          <p className="mt-5 flex flex-wrap justify-center gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=com.thepetswap.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-soft hover:brightness-95"
            >
              Get it on Google Play
            </a>
            <a
              href="#waitlist"
              className="rounded-xl bg-[#eaf5f0] px-6 py-3 font-semibold text-brand shadow-soft hover:brightness-95"
            >
              Join the iPhone waitlist
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
