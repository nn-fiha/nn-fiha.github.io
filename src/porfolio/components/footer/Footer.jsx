import React from "react";

const buildDate = process.env.REACT_APP_BUILD_DATE;
const lastUpdated = buildDate
  ? new Date(buildDate + 'T00:00:00Z').toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
  : null;

const Footer = () => {
  return (
    <footer className="bg-slate-900 dark:bg-ink-card text-slate-300 dark:text-zinc-300 w-full">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-center md:text-left">
            <p className="text-white text-sm font-bold">Nurun Nahar Fiha</p>
            <p className="mt-1 text-xs text-slate-500">
              SQA Engineer &middot; Dhaka, Bangladesh
              {lastUpdated && <> &middot; Updated {lastUpdated}</>}
            </p>
          </div>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            Back to top <i className="bx bx-up-arrow-alt"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
