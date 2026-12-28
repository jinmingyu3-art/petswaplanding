export default function FAQ() {
  const faqs = [
    {
      q: "Do you already have a community?",
      a: "Yes, our Nextdoor group has 1,000+ members and counting.",
    },
    {
      q: "Where can I join?",
      a: "You’re welcome to join ThePetSwap wherever you live. Some neighborhoods have more pet parents than others, and you can invite your neighbors to join, too.",
    },
    {
      q: "How do points work?",
      a: "Earn points by hosting or doing walks. Spend points when you need care. Track your balance in your profile.",
    },
    {
      q: "Do I get points for joining?",
      a: "Get 300 welcome points when you verify your ID and address. If you were one of the first 1,000 on our waitlist, you get the 500 points we promised you in total.",
    },
    {
      q: "Is it only dogs?",
      a: "Dogs and cats to start.",
    },
  ];

  return (
    <section className="py-12">
      <div className="mx-auto max-w-content px-4">
        <h2 className="text-3xl font-bold">FAQ</h2>
        <div className="mt-6 grid gap-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="rounded-lg bg-white p-4 shadow-soft [&_summary]:cursor-pointer [&_summary]:font-semibold"
            >
              <summary>{faq.q}</summary>
              <div className="mt-2 text-muted">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
