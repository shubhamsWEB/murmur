import { useEffect } from "react";
import { SiteFooter, SiteHeader, useOnWindows } from "./Parts";
import { downloadUrl, useWindowsRelease } from "./release";
import { usePageMotion } from "./motion";
import { KeyProvider } from "./play/key";
import { TodayProvider } from "./play/day";
import { findOldPlace } from "./play/old-places";
import Stage from "./home/Stage";
import Live from "./home/Live";
import Later from "./home/Later";
import Languages from "./home/Languages";
import Private from "./home/Private";
import Get from "./home/Get";
import Before from "./home/Before";
import Reminder from "./home/Reminder";

// The home page, top to bottom: one thing to try on each screen, all with the same key. Its words are in content.js.
export default function App() {
  const windows = useWindowsRelease();
  const onWindows = useOnWindows();
  usePageMotion();
  useEffect(findOldPlace, []);
  const downloads = { mac: downloadUrl, windows: windows.url, onWindows };

  return (
    <KeyProvider><TodayProvider>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader home />
      <main id="main">
        <Stage {...downloads} />
        <Live />
        <Later />
        <Languages />
        <Private />
        <Get {...downloads} />
        <Before />
      </main>
      <SiteFooter current="/" />
      <Reminder />
    </TodayProvider></KeyProvider>
  );
}
