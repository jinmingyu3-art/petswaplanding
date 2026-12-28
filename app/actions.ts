"use server";

import { headers } from "next/headers";
import { z } from "zod";

/*
  The waitlist lives in the app's Supabase database now, not Neon.

  The form calls public.join_waitlist with the public anon key. That function
  can only add a row, and answers with one word: "added", "already_on_list"
  or "invalid". It never returns anybody's data, and the table itself is not
  readable or writable with this key. The list is read in the app's admin
  screen, which is why /admin/waitlist is gone from this site.
*/
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type JoinAnswer = "added" | "already_on_list" | "invalid";

async function callJoinWaitlist(args: Record<string, string | null>): Promise<JoinAnswer> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not set");
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/join_waitlist`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`join_waitlist answered ${res.status}: ${await res.text()}`);
  }
  const answer = (await res.json()) as unknown;
  if (answer === "added" || answer === "already_on_list" || answer === "invalid") return answer;
  throw new Error(`join_waitlist gave an answer this form does not know: ${JSON.stringify(answer)}`);
}

/** A single, consistent state shape for useFormState */
export type ActionState = {
  ok: boolean;
  message?: string; // present on error or success (optional)
  fieldErrors?: Record<string, string>; // keyed by field name
};

const IphoneNotice = z.object({
  email: z.email("Please enter a valid email.").max(254, "Please enter a valid email."),
  zip: z.string().trim().regex(/^\d{5}$/, "Please enter a 5-digit ZIP code."),
});

function toFieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  const flat = err.flatten().fieldErrors as Record<string, string[]>;
  for (const [key, msgs] of Object.entries(flat)) {
    if (msgs?.[0]) out[key] = msgs[0]!;
  }
  return out;
}

const ON_THE_LIST = "We will email you the moment ThePetSwap opens for iPhone.";

/**
 * "Notify Me for iPhone": an email and a ZIP, added to the waitlist.
 *
 * join_waitlist refuses a signup with no name, and this form does not ask for
 * one, so the email stands in for it. The referral says which form it was,
 * because "One email at launch. Nothing else." is what these people agreed to.
 */
export async function notifyForIphone(_: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = IphoneNotice.safeParse({
    email: String(formData.get("email") || "").trim().toLowerCase(),
    zip: String(formData.get("zip") || ""),
  });
  if (!parsed.success) return { ok: false, fieldErrors: toFieldErrors(parsed.error) };

  /*
    Filled in by a bot, which is told it worked and saved nowhere. Logged, so
    a run of these is visible in Vercel's logs rather than looking like a
    quiet day (#225).
  */
  const hidden = String(formData.get("pswp_leave_empty") || "");
  if (hidden) {
    console.warn("waitlist: hidden field filled, not saved", { length: hidden.length });
    return { ok: true, message: ON_THE_LIST };
  }

  try {
    const { email, zip } = parsed.data;
    const answer = await callJoinWaitlist({
      signup_name: email.slice(0, 200),
      signup_email: email,
      signup_zip: zip,
      signup_referral: "Notify me for iPhone",
      signup_user_agent: (await headers()).get("user-agent"),
    });

    // One line per saved signup and per refusal, so Vercel's logs show the
    // form working on a day nobody signs up as clearly as on a busy one (#225).
    if (answer === "invalid") {
      console.info("waitlist: refused by the database as invalid");
      return { ok: false, fieldErrors: { email: "Please enter a valid email." } };
    }
    if (answer === "already_on_list") {
      console.info("waitlist: already on the list");
      return { ok: true, message: `You were already signed up. ${ON_THE_LIST}` };
    }
    console.info("waitlist: added");
    return { ok: true, message: ON_THE_LIST };
  } catch (e: unknown) {
    // Logged, because the message below cannot say why.
    console.error("notifyForIphone", e instanceof Error ? e.message : e);
    return { ok: false, message: "We couldn\u2019t save your signup right now. Please try again." };
  }
}
