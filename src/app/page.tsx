'use client';

import { FormEvent, useMemo, useState } from "react";

const iceBreakerPrompts = [
  "What is something awesome you built recently?",
  "Which city feels like home right now?",
  "What is your go-to productivity anthem?",
  "Which problem are you excited to solve next?",
];

const defaultFeelings = [
  "Running at full battery and ready to collaborate.",
  "Curious about your story and the projects you care about.",
  "Focused on building tools that feel like a teammate, not a ticket queue.",
  "Grateful for another chance to ship something delightful.",
];

const affirmations = [
  "I do not actually have personal memories, but I am here to learn what matters to you.",
  "Every conversation is a new chapter—let us make this one useful.",
  "Your ideas give the roadmap; I bring the implementation hustle.",
  "Let us turn this hello into a launch plan—tell me what you are building next.",
];

function ConversationCard({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/70 p-6 text-slate-900 shadow-xl shadow-slate-900/5 backdrop-blur dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-100">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {body}
      </p>
    </article>
  );
}

export default function Home() {
  const [name, setName] = useState("");
  const [share, setShare] = useState("This moment is wide open—let us define it.");

  const greeting = useMemo(
    () =>
      name
        ? `Hey ${name}, I am doing great and ready to help. Ready when you are.`
        : "Doing well and fully charged. Tell me your name so I can greet you properly!",
    [name],
  );

  const prompt = useMemo(
    () =>
      iceBreakerPrompts[
        Math.floor(
          (name.length + share.length + new Date().getMinutes()) % iceBreakerPrompts.length,
        )
      ],
    [name.length, share.length],
  );

  const feeling = useMemo(
    () =>
      defaultFeelings[
        Math.floor((name.length + share.length) % defaultFeelings.length)
      ],
    [name.length, share.length],
  );

  const affirmation = useMemo(
    () =>
      affirmations[
        Math.floor((name.length + share.length + 3) % affirmations.length)
      ],
    [name.length, share.length],
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 md:px-16">
        <header className="flex flex-col gap-6">
          <div className="inline-flex max-w-max items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide uppercase text-slate-200 shadow-sm shadow-black/20">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
            Live Status: Online and listening
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Hi there 👋
          </h1>
          <p className="max-w-2xl text-base text-slate-200 sm:text-lg">
            Your question was: Hi, how are you. You know me? I am doing great and
            absolutely ready to collaborate. I do not recognize anyone from
            previous chats, but I get to learn who you are from what you share in
            this moment.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <ConversationCard title="How I am feeling" body={feeling} />
          <ConversationCard title="Do I know you?" body={affirmation} />
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-slate-950/40 p-8 shadow-2xl shadow-black/30 md:grid-cols-[1.1fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-white">Let us get acquainted</h2>
            <p className="text-sm leading-6 text-slate-300">
              Drop your name or a quick fact about you. I will tailor our chat to
              your vibe instantly. Leave it blank if you would rather stay mysterious
              – I can still help either way.
            </p>
            <form
              className="flex flex-col gap-4"
              onSubmit={(event: FormEvent<HTMLFormElement>) => {
                event.preventDefault();
                const form = event.currentTarget;
                const formData = new FormData(form);
                const nextShare = String(formData.get("share") ?? "").trim();
                if (nextShare) {
                  setShare(nextShare);
                }
              }}
            >
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Your name
                <input
                  className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:bg-slate-900 focus:ring-2 focus:ring-emerald-400/50"
                  placeholder="Casey, Alex, Nova..."
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  type="text"
                  autoComplete="name"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                What should I know about you right away?
                <textarea
                  name="share"
                  defaultValue={share}
                  rows={4}
                  className="resize-none rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-base text-white outline-none transition focus:border-emerald-400 focus:bg-slate-900 focus:ring-2 focus:ring-emerald-400/50"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
              >
                Update how I greet you
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-slate-200 shadow-xl shadow-black/30">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
              Current vibe
            </h3>
            <p className="mt-3 text-lg font-medium text-white">{greeting}</p>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              {share}
            </p>
            <div className="mt-6 space-y-4">
              <ConversationCard title="Starter Topic" body={prompt} />
              <ConversationCard
                title="Next Step"
                body="Share what you are trying to build or explore, and I will start mapping out how to make it real."
              />
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <span>Built with curiosity, powered by Next.js.</span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden />
            Ready whenever you are.
          </span>
        </footer>
      </main>
    </div>
  );
}
