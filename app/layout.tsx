import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PawSearch Pilot — mock missing-pet network",
  description: "A mocked, safety-first prototype. No live services are connected."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="topline" role="status" aria-label="Demo mode">Pilot demo · All people, pets, cases, and matches are simulated · Not an emergency service</div>
        <header className="shell">
          <nav className="nav" aria-label="Primary navigation">
            <a className="brand" href="#top"><span className="mark" aria-hidden="true">✦</span><span>PawSearch</span></a>
            <div className="navlinks"><a href="#alerts">Active cases</a><a href="#pilot">Pilot workspace</a><a href="#command">Dispatcher console</a><a href="#neighbors">Neighborhood alerts</a></div>
            <a className="button" href="#report">Report a missing pet</a>
          </nav>
        </header>
        {children}
        <footer>
          <div className="shell">
            <div className="brand"><span className="mark" aria-hidden="true">✦</span><span>PawSearch Pilot</span></div>
            <p>All pets, people, records, reports, and matches in this interface are fictional. This private prototype cannot contact pilots, send alerts, process payments, track locations, or provide emergency assistance.</p>
            <span className="badge demo">● PILOT DEMO · NO LIVE SERVICES</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
