import { useCallback, useState } from "react";
import { UiContext } from "../lib/ui-context";
import Cursor from "./Cursor";
import Intro from "./Intro";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }) {
  const [introDone, setIntroDone] = useState(false);
  const handleComplete = useCallback(() => setIntroDone(true), []);

  return (
    <UiContext.Provider value={{ introDone }}>
      <div className="relative min-h-screen">
        <Cursor />
        {!introDone && <Intro onComplete={handleComplete} />}
        <div className="grain" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </UiContext.Provider>
  );
}
