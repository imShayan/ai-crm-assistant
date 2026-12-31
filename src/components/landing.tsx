import Link from "next/link";

const features = [
  ["Customer tracking", "Customers, status and search in one clean dashboard — no spreadsheet chaos."],
  ["Notes that matter", "Every conversation note attached to the customer, with a clear activity timeline."],
  ["AI summaries", "One click turns scattered notes into a structured customer summary."],
  ["Follow-up help", "Recommendations for the next step, so no lead goes cold quietly."],
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="text-lg font-bold">AI CRM Assistant</div>
        <nav className="flex items-center gap-3">
          <Link href="/login" className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10">Login</Link>
          <Link href="/signup" className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">Sign up free</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-400">For small sales teams, coaches and agencies</p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">Know every customer. Follow up on time.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          A simple AI-powered CRM to track customers and notes, summarise conversations,
          and decide the next follow-up — built for teams that outgrew Excel and WhatsApp threads.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400">Start free</Link>
          <Link href="/login" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">View demo dashboard</Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(([title, body]) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-emerald-500 p-8 text-slate-950 sm:p-10">
          <h2 className="text-2xl font-bold">Start with your first 10 customers</h2>
          <p className="mt-2 max-w-2xl">Add customers, write notes after every call, and let AI summarise what matters. Simple pricing for small teams coming soon.</p>
          <Link href="/signup" className="mt-6 inline-block rounded-full bg-slate-950 px-6 py-3 font-semibold text-white">Create your account</Link>
        </div>
      </section>
    </main>
  );
}
