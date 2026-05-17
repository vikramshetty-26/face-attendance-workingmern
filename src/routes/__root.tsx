import { useState } from "react";
import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Face Attendence recognition " },
      { name: "description", content: "Face Attendence recognition" },
      { name: "author", content: "Face Attendence recognition" },
      { property: "og:title", content: "Face Attendence recognition " },
      { property: "og:description", content: " Face Attendence recognition" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/register", label: "Register Face" },
    { to: "/attendance", label: "Attendance" },
    { to: "/chat", label: "AI Chat" },
  ];

  const isActivePath = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur supports-[backdrop-filter]:bg-slate-950/70">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="text-lg font-semibold tracking-tight text-white">
            Face Attendance
          </Link>

          <button
            type="button"
            className="inline-flex items-center rounded-md border border-white/20 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/10 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            Menu
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActivePath(item.to)
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActivePath(item.to)
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 grid gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-cyan-500/5 sm:grid-cols-2">
          <div>
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">Smart Attendance Dashboard</h1>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Register faces, mark attendance, and monitor your flow from one clean workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <Link
              to="/register"
              className="inline-flex rounded-md bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400"
            >
              Register New Face
            </Link>
            <Link
              to="/attendance"
              className="inline-flex rounded-md border border-cyan-300/40 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/10"
            >
              Open Attendance
            </Link>
            <Link
              to="/chat"
              className="inline-flex rounded-md border border-fuchsia-300/40 px-4 py-2 text-sm font-semibold text-fuchsia-200 transition hover:bg-fuchsia-400/10"
            >
              Open AI Chat
            </Link>
          </div>
        </section>

        <div className="rounded-xl border border-white/10 bg-black/20 p-4 sm:p-6">
          <Outlet />
        </div>
      </main>

      <Toaster />
    </div>
  );
}
