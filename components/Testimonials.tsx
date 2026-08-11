import AnimateIn from "./AnimateIn";

const testimonials = [
  {
    quote:
      "One thing that has stood out to me is his ability to deliver projects earlier than required while still maintaining quality and professionalism. He has been reliable, easy to work with, and quick to understand project goals and technical requirements. I already have additional projects lined up for him moving forward.",
    name: "Matt McCray",
    role: "Owner",
    company: "Agency Builder Pro",
    location: "US",
    initials: "MM",
    logoUrl: "/logos/agency-builder-pro.png",
    letterUrl: null,
  },
  {
    quote:
      "Messages get answered fast, tasks get picked up without chasing, and the quality of the work coming back reflects genuine care for getting it right. That combination of capability and adaptability is rare — it is what makes him genuinely useful on product development work rather than just task execution.",
    name: "Aravinth Ratnakumar",
    role: "CFO & Co-Founder",
    company: "Wiser",
    location: "UK",
    initials: "AR",
    logoUrl: "/logos/wiser.png",
    letterUrl: null,
  },
  {
    quote:
      "Dave has been a reliable and proactive technical teammate. He takes ownership of real product issues from triage through resolution and keeps momentum without needing constant hand-holding. When given a clear task list, he moves quickly, asks good questions when needed, and follows through.",
    name: "Cruz Arnett",
    role: "Founder",
    company: "Stagera.ai",
    location: "US",
    initials: "CA",
    logoUrl: "/logos/stagera.png",
    letterUrl: null,
  },
  {
    quote:
      "Dave has been a great asset to our business. He consistently delivers high-quality work, pays close attention to detail, and is thorough in his approach. He communicates clearly throughout the project process and is always organized and proactive — exactly what you want in a technical contractor.",
    name: "Gideon Leong",
    role: "Owner",
    company: "Advergreen Digital",
    location: "SG",
    initials: "GL",
    logoUrl: "/logos/advergreen.png",
    letterUrl: null,
  },
];

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-20 bg-[#F9FAFB] dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimateIn>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-3">What Clients Say</h2>
          <div className="w-10 h-1 bg-blue-600 rounded-full mb-12" />
        </AnimateIn>
      </div>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 40%, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 40%, black 60%, transparent 100%)",
        }}
      >
      <div className="animate-marquee flex gap-6" style={{ width: "max-content" }}>
        {doubled.map((t, i) => (
          <div
            key={i}
            className="w-80 h-[380px] shrink-0 bg-white dark:bg-gray-800 rounded-xl p-6 flex flex-col gap-4"
            style={{ border: "1px solid var(--card-border)", borderTop: "2px solid #2563EB" }}
          >
            <svg className="w-7 h-7 text-blue-100 dark:text-blue-900" fill="currentColor" viewBox="0 0 32 32">
              <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.5C7.5 12.067 9.067 10.5 11 10.5V8h-1zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6.5c0-1.933 1.567-3.5 3.5-3.5V8h-1z" />
            </svg>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed flex-1 italic text-sm">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="border-t border-gray-100 dark:border-gray-700 pt-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden">
                {t.logoUrl ? (
                  <img src={t.logoUrl} alt={t.company} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-blue-600 dark:text-blue-400 font-semibold text-xs">{t.initials}</span>
                )}
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{t.name}</div>
                <div className="text-gray-500 dark:text-gray-500 text-xs">
                  {t.role} · {t.company} · {t.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
