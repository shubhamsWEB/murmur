import App from "./App";
import Guide from "./Guide";
import Features from "./Features";
import FilmPage from "./FilmPage";
import { film } from "./launch";
import { features, Go, SiteFooter, SiteHeader } from "./Parts";
import { Out } from "./Icons";
import { usePageMotion } from "./motion";
import { guides } from "./guides";

// Which page an address shows. Every one is pre-rendered at build time (scripts/prerender.mjs) and picked up by the
// same code in the browser (src/main.jsx).

export const routes = ["/", features, film.path, ...guides.map((g) => g.path)];

// "/murmur/voice-typing-mac" → "/voice-typing-mac/", whatever base path the site is served from.
export function pathOf(pathname) {
  const base = import.meta.env.BASE_URL;
  let path = pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
  path = path.replace(/\/index\.html$/, "/").replace(/\/{2,}/g, "/");
  return path.endsWith("/") ? path : `${path}/`;
}

function NotFound() {
  usePageMotion();
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="guide-top" aria-labelledby="missing-title">
          <h1 id="missing-title">This page isn’t here</h1>
          <div>
            <p className="lede">The address may be mistyped, or the page may have moved. Everything about Murmur starts from the home page, and the guides are listed below.</p>
            <div className="buttons"><Go href={import.meta.env.BASE_URL} icon={<Out />}>Go to the home page</Go></div>
          </div>
        </section>
      </main>
      <SiteFooter current="" />
    </>
  );
}

export default function Site({ path }) {
  if (path === "/") return <App />;
  if (path === features) return <Features />;
  if (path === film.path) return <FilmPage />;
  const guide = guides.find((g) => g.path === path);
  return guide ? <Guide guide={guide} /> : <NotFound />;
}
