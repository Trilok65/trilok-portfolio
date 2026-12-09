"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPortfolioContent } from "../lib/portfolio-store";

export default function CVPage() {
  const [cvFile, setCvFile] = useState({ fileName: "", dataUrl: "" });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      const content = getPortfolioContent();
      setCvFile({
        fileName: content.cvFileName || "",
        dataUrl: content.cvDataUrl || "",
      });
      setIsLoaded(true);
    };

    sync();
    window.addEventListener("portfolio-content-updated", sync);

    return () => window.removeEventListener("portfolio-content-updated", sync);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 print:bg-white print:p-0">
      <div className="mx-auto mb-6 flex max-w-4xl items-center justify-between rounded-xl bg-slate-900 px-5 py-3 text-white print:hidden">
        <Link href="/" className="font-mono text-sm text-emerald-400 hover:underline">
          ← Back to Portfolio
        </Link>
        <div className="flex items-center gap-3">
          {isLoaded && cvFile.dataUrl ? (
            <>
              <a
                href={cvFile.dataUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Open uploaded PDF
              </a>
              <a
                href={cvFile.dataUrl}
                download={cvFile.fileName}
                className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                Download PDF
              </a>
            </>
          ) : isLoaded ? (
            <button
              onClick={() => window.print()}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Save / Print as PDF (Ctrl+P)
            </button>
          ) : null}
        </div>
      </div>

      {isLoaded && cvFile.dataUrl ? (
        <div className="mx-auto mb-6 max-w-4xl rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 print:hidden">
          Uploaded CV active: <span className="font-semibold text-emerald-100">{cvFile.fileName}</span>
        </div>
      ) : null}

      {!isLoaded ? (
        <p role="status" className="mx-auto max-w-4xl rounded-lg bg-white p-8 text-sm text-slate-600 shadow-xl">
          Loading CV…
        </p>
      ) : cvFile.dataUrl ? (
        <div className="mx-auto max-w-4xl rounded-lg bg-white p-2 shadow-xl print:p-0 print:shadow-none sm:p-4">
          <iframe
            src={cvFile.dataUrl}
            title={`Uploaded CV: ${cvFile.fileName}`}
            className="block h-[75vh] min-h-[640px] w-full rounded border-0 bg-white"
          />
        </div>
      ) : (
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-xl print:p-6 print:shadow-none sm:p-12">
        <header className="mb-5 border-b-2 border-slate-900 pb-4">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight text-slate-900">
            Trilok Neupane
          </h1>
          <p className="mt-0.5 text-base font-bold text-emerald-700">
            Website Developer | Web Engineer | DevOps &amp; Cloud Enthusiast
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
            <span>Lalitpur, Nepal</span>
            <span>•</span>
            <span>+977-9840878214</span>
            <span>•</span>
            <span>neupanetrilok44@gmail.com</span>
            <span>•</span>
            <span>linkedin.com/in/trilok-neupane-18517927a</span>
          </div>
        </header>

        <section className="mb-5">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Professional Summary
          </h2>
          <p className="text-xs leading-relaxed text-slate-700">
            Bachelor of Computer Applications graduate from Tribhuvan University and <strong>Website Developer</strong> currently working at <strong>Thrive Digital</strong> and <strong>Nepal Exporting IT</strong>. Experienced in building modern, responsive websites and interested in frontend and backend development. Continuing practical learning in Linux, Docker, AWS, Terraform, infrastructure management, and deployment automation.
          </p>
        </section>

        <section className="mb-5">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Technical Skills
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            <p>
              <strong className="text-slate-900">DevOps, Cloud &amp; Infrastructure:</strong> Linux (Ubuntu/Bash), Docker, AWS labs, Terraform labs, Git &amp; GitHub, CI/CD concepts, DNS, SSL
            </p>
            <p>
              <strong className="text-slate-900">Frontend &amp; CMS Stack:</strong> JavaScript (ES6+), React.js, Next.js, Tailwind CSS, HTML5, CSS3, WordPress CMS (Custom Themes, Elementor, Optimization), Responsive UI
            </p>
            <p>
              <strong className="text-slate-900">Backend, Databases &amp; Networking:</strong> PHP, MySQL, Relational DB Design, OSI &amp; TCP/IP Models, IP Subnetting, SSH, Git &amp; GitHub, System Troubleshooting
            </p>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Professional Experience
          </h2>

          <div className="mb-3">
            <div className="flex flex-wrap items-baseline justify-between">
              <h3 className="text-xs font-bold text-slate-900">
                Website Developer — <span className="text-emerald-700">Thrive Digital</span>
              </h3>
              <span className="text-[11px] text-slate-500">Sep 15, 2026 – Present</span>
            </div>
            <ul className="mt-1 list-inside list-disc space-y-1 text-xs text-slate-700">
              <li>Developing new websites and modern, responsive interfaces.</li>
              <li>Implementing layouts and website functionality.</li>
              <li>Working on website development projects and collaborating on development tasks.</li>
              <li>Improving user experience and website performance.</li>
            </ul>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between">
              <h3 className="text-xs font-bold text-slate-900">
                Website Developer — <span className="text-emerald-700">Nepal Exporting IT</span>
              </h3>
              <span className="text-[11px] text-slate-500">Oct 6, 2026 – Present</span>
            </div>
            <ul className="mt-1 list-inside list-disc space-y-1 text-xs text-slate-700">
              <li>Developing websites for business and client requirements.</li>
              <li>Creating responsive and user-friendly interfaces.</li>
              <li>Working with modern frontend technologies and implementing website features.</li>
              <li>Supporting website deployment and technical configurations where applicable.</li>
            </ul>
          </div>
        </section>

        <section className="mb-5">
          <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Selected Website Work
          </h2>
          <div className="space-y-1.5 text-xs text-slate-700">
            <p>
              <strong className="text-slate-900">SILOG Supply Chain Solutions</strong> — Website development work.{" "}
              <a href="https://www.silogscs.com/" className="text-emerald-700">silogscs.com</a>
            </p>
            <p>
              <strong className="text-slate-900">TOVESA</strong> — Website development work.{" "}
              <a href="https://tovesa.com.mx/" className="text-emerald-700">tovesa.com.mx</a>
            </p>
            <p>
              <strong className="text-slate-900">Nepal Exporting IT</strong> — Corporate website development.{" "}
              <a href="https://www.nepalexportingit.com/" className="text-emerald-700">nepalexportingit.com</a>
            </p>
            <p>
              <strong className="text-slate-900">Teen Missions International</strong> — WordPress website contribution.{" "}
              <a href="https://teenmissions.org/" className="text-emerald-700">teenmissions.org</a>
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <section>
            <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
              Education
            </h2>
            <p className="text-xs font-bold text-slate-900">Bachelor of Computer Applications (BCA)</p>
            <p className="mb-1.5 text-[11px] text-slate-600">Tribhuvan University | Graduate</p>
          </section>

          <section>
            <h2 className="mb-2 border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-wider text-slate-900">
              Learning &amp; Languages
            </h2>
            <p className="text-xs font-bold text-slate-900">DevOps &amp; Cloud Practice</p>
            <p className="mb-1.5 text-[11px] text-slate-600">Hands-on labs with Linux, Docker, AWS, and Terraform</p>
            <p className="text-xs font-bold text-slate-900">Languages</p>
            <p className="text-[11px] text-slate-600">Nepali (Native) • English (Professional) • Hindi (Conversational)</p>
          </section>
        </div>
      </div>
      )}
    </div>
  );
}
