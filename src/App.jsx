import { useState } from "react";
import { SiteFooter, SiteHeader, useOnWindows } from "./Parts";
import { downloadUrl, useRelease, useWindowsRelease } from "./release";
import { useRecentReleases } from "./releases";
import { usePageMotion } from "./motion";
import Flight from "./home/Flight";
import Day from "./home/Day";
import { Live, OnScreen, Schedules, Seven } from "./home/Doing";
import Speaking from "./home/Speaking";
import { Languages, Meetings, Memory } from "./home/Knowing";
import { Details, FilmSection, Install, OpenSource, Price, Privacy, Questions } from "./home/Terms";

// The home page, top to bottom. Its words are in content.js, and everything that moves with the scroll in motion.js.
export default function App() {
  const { sizeText: macSize } = useRelease();
  const windows = useWindowsRelease();
  const onWindows = useOnWindows();
  const releases = useRecentReleases();
  const [hour, setHour] = useState(-1);
  const [act, setAct] = useState(0);
  usePageMotion({ onHour: setHour, onAct: setAct });
  const downloads = { mac: downloadUrl, windows: windows.url, macSize, windowsSize: windows.sizeText, onWindows };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader home />
      <main id="main">
        <Flight mac={downloads.mac} windows={downloads.windows} onWindows={onWindows} />
        <Day hour={hour} />
        <div className="over">
          <Seven act={act} />
          <Schedules />
          <OnScreen />
          <Speaking />
          <Live />
          <Meetings />
          <Memory />
          <Languages />
          <FilmSection />
          <Price />
          <Privacy />
          <Details />
          <OpenSource releases={releases} />
          <Install {...downloads} />
          <Questions macSize={macSize} windowsSize={windows.sizeText} />
        </div>
      </main>
      <SiteFooter current="/" />
    </>
  );
}
