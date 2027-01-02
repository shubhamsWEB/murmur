import { useEffect } from "react";
import { SiteFooter, SiteHeader, useOnWindows } from "./Parts";
import { downloadUrl, useWindowsRelease } from "./release";
import { usePageMotion } from "./motion";
import { show } from "./play/show";
import { findOldPlace } from "./play/old-places";
import Stage from "./home/Stage";
import Live from "./home/Live";
import Later from "./home/Later";
import Languages from "./home/Languages";
import Private from "./home/Private";
import Get from "./home/Get";
import Before from "./home/Before";
import Along from "./home/Along";
import Reminder from "./home/Reminder";
import SoundSwitch from "./home/SoundSwitch";

// The home page, top to bottom. It plays itself: one press on a key and Murmur shows and tells (play/show.js). What's said
// is in play/lines.js, the other words in content.js and here.
export default function App() {
  const windows = useWindowsRelease();
  const onWindows = useOnWindows();
  usePageMotion();
  useEffect(findOldPlace, []);
  useEffect(() => show.listen(), []);
  const downloads = { mac: downloadUrl, windows: windows.url, onWindows };

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader home><SoundSwitch /></SiteHeader>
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
      <Along />
      <Reminder />
    </>
  );
}
