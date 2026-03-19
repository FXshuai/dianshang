import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-2">
          <div className="font-semibold tracking-tight text-zinc-100">
            PANDA
          </div>
          <p className="text-sm text-zinc-400">
            Dark neon storefront UI clone built with Next.js.
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-200">Links</div>
          <ul className="space-y-1 text-sm text-zinc-400">
            <li>
              <Link className="hover:text-white" href="/products">
                Shop
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" href="/">
                Home
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-semibold text-zinc-200">Contact</div>
          <p className="text-sm text-zinc-400">
            Email:{" "}
            <a className="hover:text-white" href="mailto:hello@example.com">
              hello@example.com
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 text-xs text-zinc-500">
          <div>© {new Date().getFullYear()} PANDA.</div>
          <div>Built for a visual clone.</div>
        </div>
      </div>
    </footer>
  );
}

