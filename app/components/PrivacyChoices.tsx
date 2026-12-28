"use client";

import { useEffect, useState } from "react";
import { stopAnalytics } from "./siteAnalytics";
import { hasOptedOut, optOut, sendsGlobalPrivacyControl } from "./privacyChoice";

/*
  "Your Privacy Choices": turns off the Meta Pixel and Google Analytics for
  this browser and remembers it (petswap-community#50, #200).
*/
export default function PrivacyChoices() {
  const [state, setState] = useState<"unknown" | "tracking" | "off">("unknown");
  useEffect(() => {
    setState(sendsGlobalPrivacyControl() || hasOptedOut() ? "off" : "tracking");
  }, []);

  const onClick = () => {
    if (state === "tracking") {
      optOut();
      stopAnalytics();
      window.location.reload();
      return;
    }
    window.alert(
      sendsGlobalPrivacyControl()
        ? "Your browser sends Global Privacy Control, so this site does not share your activity with advertising partners."
        : "You have opted out. This browser does not share your activity with advertising partners."
    );
  };

  return (
    <button type="button" onClick={onClick} className="text-brand-dark hover:underline">
      Your Privacy Choices
    </button>
  );
}
