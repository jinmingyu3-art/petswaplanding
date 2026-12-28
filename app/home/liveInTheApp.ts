/*
  What the homepage may promise.

  The new page describes two things that are on the staging app and not yet in
  the live one. The public site leaves them out until they are, so nobody
  downloads the app for something it does not have. Every preview shows them,
  so the whole design can be reviewed. Set one to true on the day its switch
  goes on in production.
*/
const LIVE_IN_THE_APP = {
  welcomePoints: false,
  endorsements: false,
};

export function isShown(feature: keyof typeof LIVE_IN_THE_APP): boolean {
  return LIVE_IN_THE_APP[feature] || process.env.VERCEL_ENV !== "production";
}
