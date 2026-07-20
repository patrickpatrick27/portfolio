"use client";
import { useState } from "react";
import AnimateIn from "./AnimateIn";
import BrowserMockup from "./BrowserMockup";
import PhoneMockup from "./PhoneMockup";

type Status = "live" | "confidential" | "github" | "internal";
type Category = "dev" | "automation";

type Project = {
  name: string;
  description: string;
  stack: string[];
  status: Status;
  image: string;
  mockup: "browser" | "phone";
  link?: string;
  placeholder?: boolean;
  category: Category;
};

const projects: Project[] = [
  {
    name: "10Q Holdings Dashboard",
    description:
      "Internal lead management platform replacing spreadsheet workflows for multi-company LinkedIn outreach. Manages 4,578+ leads across pipeline stages with real-time tracking.",
    stack: ["Next.js", "TypeScript", "Supabase", "Google OAuth"],
    status: "live",
    image: "/projects/image3.png",
    mockup: "browser",
    link: "https://10q-dashboard.vercel.app/login",
    category: "dev",
  },
  {
    name: "Wiser Finance Dashboard",
    description:
      "AR management portal tracking payments, forecasts, and aging reports for a UK employer branding firm with £1M+ monthly billing.",
    stack: ["Next.js", "TypeScript", "Supabase", "Google OAuth"],
    status: "confidential",
    image: "/projects/image17.png",
    mockup: "browser",
    category: "dev",
  },
  {
    name: "Unlocking Language Dashboard",
    description:
      "Multi-source business intelligence dashboard for a UK speech therapy company, integrating Ninox, GoHighLevel, and Xero into a single operations view with KPI reporting and time-range filtering. Tracks 702 active clients and 21,054 sessions.",
    stack: ["Next.js", "TypeScript", "Supabase", "Ninox API", "GoHighLevel API", "Xero API"],
    status: "confidential",
    image: "/projects/unlocking-language.png",
    mockup: "browser",
    category: "dev",
  },
  {
    name: "HeyVA Hiring Platform",
    description:
      "Claude-powered hiring chatbot and full-stack web platform for a pre-launch US remote hiring marketplace. Built with the Anthropic Claude API for conversational candidate intake.",
    stack: ["Next.js", "TypeScript", "Supabase", "Claude API", "React"],
    status: "confidential",
    image: "/projects/heyva.png",
    mockup: "browser",
    category: "dev",
  },
  {
    name: "Email Bison Monitor",
    description:
      "Internal ops dashboard for a US agency, monitoring 1,900+ email accounts and 111,000+ campaign sends in real time.",
    stack: ["Next.js", "TypeScript", "Supabase", "Email Bison API"],
    status: "confidential",
    image: "/projects/image5.png",
    mockup: "browser",
    category: "dev",
  },
  {
    name: "NAP Finder",
    description:
      "Flutter geolocation app used daily by field technicians to locate 3,000+ network access points across Cavite, replacing manual spreadsheet lookups.",
    stack: ["Flutter", "Dart", "OpenStreetMap", "Google Sheets API"],
    status: "internal",
    image: "/projects/image6.jpg",
    mockup: "phone",
    category: "dev",
  },
  {
    name: "AquaLink",
    description:
      "Flutter delivery management app with role-based views for dispatchers and customers, real-time order tracking, offline-first architecture, and an analytics dashboard. Tracks ₱100,000+ in deliveries and 2,500+ total gallons monthly.",
    stack: ["Flutter", "Dart", "Supabase", "Hive"],
    status: "internal",
    image: "/projects/image11.jpg",
    mockup: "phone",
    category: "dev",
  },
  {
    name: "Pinpoint",
    description:
      "Real-time location sharing web app. Create a session, share a link, see everyone on a live map. No account needed.",
    stack: ["Next.js", "Supabase Realtime", "Leaflet", "OpenStreetMap"],
    status: "live",
    image: "/projects/pinpoint2.jpg",
    mockup: "browser",
    link: "https://pinpoint-tau.vercel.app",
    category: "dev",
  },
  {
    name: "Mountaintop Telecom Installation Form",
    description:
      "Customer-facing internet subscription portal for a Philippine telecoms provider. Lets subscribers browse plans from 50 to 500 Mbps and submit installation requests online.",
    stack: ["React", "Firebase Hosting"],
    status: "live",
    image: "/projects/image8.png",
    mockup: "browser",
    link: "https://telecom-installation-form.web.app",
    category: "dev",
  },
  {
    name: "Make Calendar Automation",
    description:
      "AI-powered Gmail-to-Google Calendar automation using Make.com and Make AI Toolkit. Watches inbound emails, extracts event details via AI, routes by event type, and auto-creates calendar entries with attendee handling. Processes 450+ emails per month, auto-creating 60-70 calendar events across 4 family calendars.",
    stack: ["Make.com", "Make AI Toolkit", "Gmail API", "Google Calendar API", "Google Sheets"],
    status: "confidential",
    image: "/projects/make-calendar.png",
    mockup: "browser",
    category: "automation",
  },
  {
    name: "Advergreen WhatsApp Pipeline",
    description:
      "Automated WhatsApp Business API integration for a Singapore digital agency, routing and logging inbound client inquiries into CRM pipelines via webhooks and Pabbly. Automatically captures structured lead data (housing type, nationality preference, requirements) from WhatsApp into the CRM.",
    stack: ["Pabbly", "WhatsApp Business API", "Airtable", "Webhooks"],
    status: "confidential",
    image: "/projects/advergreen.png",
    mockup: "browser",
    category: "automation",
  },
  {
    name: "OLJ Job Scout Bot",
    description:
      "24/7 Python automation agent that monitors OnlineJobs.ph and delivers real-time Telegram alerts for matched job listings, deployed as a Linux systemd service. Monitors 5,000-8,000+ active listings daily.",
    stack: ["Python", "BeautifulSoup", "HTTPX", "SQLite", "Telegram Bot API", "Linux systemd"],
    status: "github",
    image: "/projects/image13.png",
    mockup: "browser",
    link: "https://github.com/patrickpatrick27",
    category: "automation",
  },
  {
    name: "Google Apps Script Inventory System",
    description:
      "Automated warehouse inventory monitoring for a Philippine telecoms company, reducing inventory data entry from 4 hours to 20-30 minutes via Google Sheets automation.",
    stack: ["Google Apps Script", "Google Sheets", "Google Workspace APIs"],
    status: "internal",
    image: "/projects/image14.png",
    mockup: "browser",
    category: "automation",
  },
];

const statusConfig: Record<Status, { label: string; className: string }> = {
  live: { label: "Live", className: "bg-green-100 text-green-700" },
  confidential: {
    label: "Confidential - demo on call",
    className: "bg-gray-100 text-gray-600",
  },
  github: { label: "GitHub", className: "bg-gray-900 text-white" },
  internal: {
    label: "In production - internal use",
    className: "bg-gray-100 text-gray-600",
  },
};

const tabs: { label: string; value: "all" | Category }[] = [
  { label: "All", value: "all" },
  { label: "Web, Apps & Dashboards", value: "dev" },
  { label: "Automations & Scripts", value: "automation" },
];

function ExternalLinkIcon() {
  return (
    <svg
      className="w-3.5 h-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"all" | Category>("all");

  const filtered =
    activeTab === "all" ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-5xl mx-auto">
        <AnimateIn>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-3">Projects</h2>
          <div className="w-10 h-1 bg-blue-600 rounded-full mb-4" />
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Production systems in active daily use.
          </p>
        </AnimateIn>

        <AnimateIn delay={60}>
          <div className="flex gap-2 mb-10 border-b border-gray-200 dark:border-gray-800">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  activeTab === tab.value
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400"
                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, i) => {
            const badge = statusConfig[project.status];
            const featured = i === 0;

            return (
              <AnimateIn
                key={project.name}
                delay={i * 30}
                className={`flex flex-col ${featured ? "md:col-span-2" : ""}`}
              >
                <div
                  className={`bg-[#F9FAFB] dark:bg-gray-900 rounded-xl overflow-hidden flex flex-1 hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-gray-900 transition-[transform,box-shadow] duration-200 ${
                    featured ? "flex-col md:flex-row" : "flex-col"
                  }`}
                  style={{ border: "1px solid var(--card-border)", borderTop: "2px solid #2563EB" }}
                >
                  {/* Screenshot */}
                  <div className={`bg-white dark:bg-gray-950 p-4 border-b border-gray-100 dark:border-gray-800 ${featured ? "md:w-3/5 md:border-b-0 md:border-r" : ""}`}>
                    {project.placeholder ? (
                      <div className="rounded-lg border border-gray-200 dark:border-gray-700 shadow-md overflow-hidden">
                        <div className="bg-gray-100 dark:bg-gray-800 px-3 py-2 flex items-center gap-1.5 border-b border-gray-200 dark:border-gray-700">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                        </div>
                        <div className="aspect-video bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                          <span className="text-sm text-gray-400 dark:text-gray-600">Screenshot coming soon</span>
                        </div>
                      </div>
                    ) : project.mockup === "browser" ? (
                      <BrowserMockup src={project.image} alt={project.name} confidential={project.status === "confidential"} priority={featured} />
                    ) : (
                      <div className="py-4 flex justify-center">
                        <PhoneMockup src={project.image} alt={project.name} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className={`flex flex-col gap-3 flex-1 ${featured ? "p-6 md:p-8 justify-center" : "p-5"}`}>
                    {featured && (
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                        Featured Project
                      </span>
                    )}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`font-semibold text-gray-900 dark:text-gray-100 leading-snug ${featured ? "text-xl" : ""}`}>
                        {project.name}
                      </h3>
                      <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full font-medium ${badge.className}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className={`text-gray-600 dark:text-gray-400 leading-relaxed ${featured ? "text-base" : "text-sm"}`}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <div className="mt-auto pt-1">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                        >
                          {project.status === "github" ? "View on GitHub" : "Open App"}
                          <ExternalLinkIcon />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
