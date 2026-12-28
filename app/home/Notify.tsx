"use client";

import {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { notifyForIphone, type ActionState } from "@/actions";
import { fbqTrack } from "@/components/MetaPixel";
import { AppleIcon } from "./icons";

const OpenSheet = createContext<() => void>(() => {});

/** "Notify Me for iPhone". Opens the sheet that adds somebody to the waitlist. */
export function NotifyButton() {
  const open = useContext(OpenSheet);
  return (
    <button className="btn btn-iphone" type="button" onClick={open}>
      <AppleIcon />
      Notify Me for iPhone
    </button>
  );
}

export function NotifyProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLInputElement>("#nfEmail")?.focus();
  };

  // Older posts and ads link to thepetswap.com/#waitlist, which was the form.
  useEffect(() => {
    if (window.location.hash === "#waitlist") open();
  }, []);

  return (
    <OpenSheet.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="sheet-backdrop"
        aria-labelledby="sheetTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="sheet">
          <button className="close" type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
            &times;
          </button>
          <NotifyForm />
        </div>
      </dialog>
    </OpenSheet.Provider>
  );
}

const START: ActionState = { ok: false };

function NotifyForm() {
  const [state, submit, pending] = useActionState(notifyForIphone, START);
  // Held here because React empties an uncontrolled form after its action, and
  // somebody who mistyped one box should not have to retype the other.
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");

  useEffect(() => {
    if (state.ok) fbqTrack("Lead", { value: 0, currency: "USD" });
  }, [state]);

  if (state.ok) {
    return (
      <div className="sheet-success" role="status">
        <Confetti />
        <div className="tick" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5 9.5 18 20 6.5" /></svg>
        </div>
        <h2 id="sheetTitle">You are on the list</h2>
        <p>{state.message}</p>
      </div>
    );
  }

  const { email: emailError, zip: zipError } = state.fieldErrors ?? {};
  return (
    <>
      <h2 id="sheetTitle">Be the first to know.</h2>
      <p className="sub">ThePetSwap is coming to iPhone. We&apos;ll let you know as soon as it&apos;s available.</p>
      <form action={submit} noValidate>
        {/* A name no browser fills in for a real person (#225). */}
        <input type="text" name="pswp_leave_empty" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" hidden />

        <label htmlFor="nfEmail">Email address</label>
        <input id="nfEmail" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!emailError} aria-describedby={emailError ? "nfEmailError" : undefined} />
        {emailError && <p className="field-error" id="nfEmailError">{emailError}</p>}

        <label htmlFor="nfZip">ZIP code</label>
        <input id="nfZip" name="zip" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="90025" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value)} aria-invalid={!!zipError} aria-describedby={zipError ? "nfZipError" : undefined} />
        {zipError && <p className="field-error" id="nfZipError">{zipError}</p>}

        <button className="btn btn-android" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Notify Me at Launch"}
        </button>
        {state.message && <p className="field-error" role="alert">{state.message}</p>}
        <p className="fine">One email at launch. Nothing else.</p>
      </form>
    </>
  );
}

const CONFETTI_COLORS = ["#a9b39b", "#1d4d38", "#dde4d0", "#2a6a4c"];

function Confetti() {
  const [pieces] = useState<CSSProperties[]>(() =>
    Array.from({ length: 26 }, (_, i) => ({
      left: `${8 + Math.random() * 84}%`,
      background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      animation: `confFall ${0.9 + Math.random() * 0.8}s ease-out ${Math.random() * 0.25}s forwards`,
    }))
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, i) => <i key={i} style={style} />)}
    </div>
  );
}
