import { Beer, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-brown-800 text-amber-100/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Beer className="h-5 w-5 text-amber-400" />
            <span className="font-heading text-lg font-semibold text-amber-100">
              {siteConfig.name}
            </span>
          </div>

          <p className="text-sm text-amber-100/50">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-amber-100/60 hover:text-amber-400 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
