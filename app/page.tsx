import type { Metadata } from "next";
import Image from "next/image";
import "./home/home.css";
import { headlineFontCss } from "./home/font";
import HomeEffects from "./home/HomeEffects";
import HomeFooter from "./home/HomeFooter";
import { PlayIcon } from "./home/icons";
import { isShown } from "./home/liveInTheApp";
import { heroPhoto, wallPhotos } from "./home/memberPhotos";
import { NotifyButton, NotifyProvider } from "./home/Notify";

export const metadata: Metadata = {
  title: { absolute: "ThePetSwap. Pet care from a neighbor. No cash needed." },
};

const GROUPS: [name: string, href: string][] = [
  ["Nextdoor", "https://nextdoor.com/g/2reihzi/"],
  ["Los Angeles", "https://www.facebook.com/groups/1357795395706714"],
  ["Hawaii", "https://www.facebook.com/groups/1433651681628988"],
  ["San Diego", "https://www.facebook.com/groups/768524882978657"],
  ["Orange County", "https://www.facebook.com/groups/1227592992857591"],
  ["Austin", "https://www.facebook.com/groups/1959166521346760"],
  ["San Francisco", "https://www.facebook.com/groups/922116453533537"],
  ["New York", "https://www.facebook.com/groups/912038668450794"],
  ["Miami", "https://www.facebook.com/groups/1645620853466166"],
  ["Orlando", "https://www.facebook.com/groups/1425446625994515"],
  ["Houston", "https://www.facebook.com/groups/1601354101016443"],
  ["Seattle", "https://www.facebook.com/groups/1641800086955242"],
  ["Dallas", "https://www.facebook.com/groups/771089472395393"],
  ["Dubai", "https://www.facebook.com/groups/2054392878504240"],
  ["Pittsburgh", "https://www.facebook.com/groups/956874290016281"],
  ["Chicago", "https://www.facebook.com/groups/919916487465050"],
  ["Washington DC", "https://www.facebook.com/groups/1775716870055727"],
];

function AndroidButton() {
  return (
    <a className="btn btn-android" href="https://play.google.com/store/apps/details?id=com.thepetswap.app" target="_blank" rel="noopener">
      <PlayIcon />
      Download for Android
    </a>
  );
}

export default function Page() {
  const hero = heroPhoto();
  const wall = wallPhotos();
  const fontCss = headlineFontCss();

  const screens = [
    {
      src: "/images/home/app-map.jpg",
      alt: "ThePetSwap app map screen showing pet care near you in West Los Angeles",
      title: "Discover nearby neighbors",
      text: "The map shows members near you who can help, and members whose pets need care.",
    },
    {
      src: "/images/home/app-profile.jpg",
      alt: "ThePetSwap app member profile screen with reviews and verification",
      title: "Find the right match",
      text: isShown("endorsements")
        ? "Profiles show reviews, endorsements and verification badges, so you can choose with confidence."
        : "Profiles show reviews and verification badges, so you can choose with confidence.",
    },
    {
      src: "/images/home/app-my-swaps.jpg",
      alt: "ThePetSwap app My Swaps screen showing points and confirmed visits",
      title: "Manage your swaps",
      text: "See your points balance and every visit, walk and stay in one place.",
    },
  ];

  const faqs = [
    { q: "Is ThePetSwap free?", a: "Yes. Joining is free and pet care runs on points, not cash. You earn points by caring for neighbors' pets and spend them when your own pet needs care." },
    { q: "How do points work?", a: "Every time you walk, visit or host a neighbor's pet, you earn points. When your pet needs care, you spend points with any member who can help. Points cannot be bought or sold." },
    ...(isShown("welcomePoints") ? [{ q: "How do I get my 300 welcome points?", a: "Verify your ID and address in the app and 300 welcome points are added to your balance. You can use them right away for walks, visits or boarding." }] : []),
    { q: "Do I have to care for the same person's pet?", a: "No. That is the beauty of points. Help one neighbor and get help from another. You never need a direct swap with the same person." },
    {
      q: "How do I find someone I trust?",
      a: isShown("endorsements")
        ? "Look for verification badges on profiles, read ratings and reviews, and read community endorsements. Message in the app and arrange a meet and greet before you confirm a swap."
        : "Look for verification badges on profiles and read ratings and reviews. Message in the app and arrange a meet and greet before you confirm a swap.",
    },
    { q: "Where is ThePetSwap available?", a: "West Los Angeles is our first launch focus. You can join from anywhere in the United States and help grow the community in your own neighborhood." },
    { q: "Can I join if I have a cat?", a: "Yes. ThePetSwap is for dogs and cats. Add your cat to your profile with feeding, litter and care notes." },
    { q: "When will the iPhone app be available?", a: "The Android app is live now. The iPhone app is coming soon. Join the waitlist and we will email you the moment it opens." },
  ];

  return (
    <div className="tps-home">
      {fontCss && <style dangerouslySetInnerHTML={{ __html: fontCss }} />}
      <HomeEffects />
      <NotifyProvider>
    <header className="topbar">
      <div className="wrap topbar-in">
        <a className="logo" href="#top" aria-label="ThePetSwap home">
          <span>ThePetSwap</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a className="nl" href="#how">How It Works</a>
          <a className="nl" href="#safety">Safety</a>
          <a className="nl" href="#story">Our Story</a>
          <a className="nl" href="#faq">FAQ</a>
        </nav>
      </div>
    </header>

    <main id="top">

        <div className="hero">
        <div className="wrap">
          <div className="hero-inner" data-reveal>
            <h1>Pet care from <span className="keep">a neighbor.</span> <span className="nc">No cash needed.</span></h1>
            <p className="lede">Earn points by walking, visiting or hosting a neighbor&apos;s pet. Use those points when you need care for your own.</p>
            <div className="cta-row">
              <AndroidButton />
              <NotifyButton />
            </div>
            <p className="free-line">Free to join. No credit card required.</p>
          </div>
          <div className="hero-visual" data-reveal>
            <Image className="hero-photo" src={hero.src} alt={hero.alt} width={1196} height={780} sizes="(min-width: 920px) 880px, 100vw" priority />
          </div>
        </div>
      </div>

        {isShown("welcomePoints") && (
      <section className="points-sec" id="points">
        <div className="wrap">
          <div className="points-inner" data-reveal>
            <h2>Your first pet care could be on us.</h2>
            <div className="points-big"><span id="pointsCount">300</span><small>WELCOME POINTS</small></div>
            <p className="points-msg">Get <strong>300 welcome points</strong> when you verify your ID and address. Spend them on care for your own pet.</p>
            <div className="ex-row">
              <div className="ex-card ex-1">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/></svg>
                <div className="ex-kicker" aria-hidden="true">&nbsp;</div>
                <div className="ex-num">3</div>
                <div className="ex-label">NIGHTS</div>
                <div className="ex-sub">Of boarding</div>
              </div>
              <div className="ex-or" aria-hidden="true">OR</div>
              <div className="ex-card ex-2">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="7.5" cy="7.5" r="2.6"/><circle cx="16.5" cy="7.5" r="2.6"/><circle cx="4.8" cy="12.8" r="2.2"/><circle cx="19.2" cy="12.8" r="2.2"/><path d="M12 11.5c2.6 0 4.8 2.3 4.8 4.7 0 1.6-1.2 2.6-2.7 2.6-0.8 0-1.3-.3-2.1-.3s-1.3.3-2.1.3c-1.5 0-2.7-1-2.7-2.6 0-2.4 2.2-4.7 4.8-4.7Z"/></svg>
                <div className="ex-kicker">Up to</div>
                <div className="ex-num">15</div>
                <div className="ex-label">WALKS</div>
                <div className="ex-sub">Of dog walking</div>
              </div>
            </div>
            <p className="points-fine">Examples are approximate. Points needed can vary with the pet, the kind of care and how long the care lasts.</p>
          </div>
        </div>
      </section>
      )}

        <section id="how">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>How it works</h2>
          </div>
          <div className="steps" data-reveal>
            <div className="step"><div className="num">1</div><h3>Create your profile</h3><p>Introduce yourself and your pets, including their routines and care needs.</p></div>
            <div className="step"><div className="num">2</div><h3>Find neighbors</h3><p>Explore the map, browse profiles, read reviews and arrange a meet and greet.</p></div>
            <div className="step"><div className="num">3</div><h3>Earn points</h3><p>Help a neighbor by walking, visiting or hosting their pet.</p></div>
            <div className="step"><div className="num">4</div><h3>Get pet care</h3><p>Use your points whenever your own pet needs care.</p></div>
          </div>
          <div className="swap-note" data-reveal>
            <h3>Help one neighbor. Get help from another.</h3>
            <p>You do not have to exchange care with the same person. Points move through the whole community, so the neighbor you help and the neighbor who helps you can be two different people.</p>
          </div>
        </div>
      </section>

        <section className="pictures" id="app">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Meet ThePetSwap.</h2>
            <p>A look inside the app.</p>
          </div>
          <div className="phones" data-reveal>
            {screens.map((s) => (
              <div className="phone-wrap" key={s.src}>
                <div className="phone"><Image src={s.src} alt={s.alt} width={1080} height={1920} sizes="300px" /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        <section id="safety">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Your pet is family. We get it.</h2>
          </div>
          <div className="safety-grid" data-reveal>
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"/><path d="M9 12l2 2 4-4"/></svg></div>
              <h3>ID and address verification</h3>
              <p>Members can verify their ID and address and show a badge on their profile.</p>
            </div>
            {isShown("endorsements") && (
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9.5" r="5.5"/><path d="M12 12.6s-2.3-1.5-2.3-2.9c0-.8.6-1.4 1.3-1.4.4 0 .8.2 1 .5.2-.3.6-.5 1-.5.7 0 1.3.6 1.3 1.4 0 1.4-2.3 2.9-2.3 2.9Z"/><path d="M8.7 14.2 7.3 20.3l2.9-1.6 1.8 1.3M15.3 14.2l1.4 6.1-2.9-1.6-1.8 1.3"/></svg></div>
              <h3>Community endorsements</h3>
              <p>Members who know each other can vouch for one another.</p>
            </div>
            )}
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8L12 3.6Z"/></svg></div>
              <h3>Ratings and reviews</h3>
              <p>Read honest reviews from members after every swap.</p>
            </div>
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="3.2"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M3.5 20c.6-3 2.4-4.6 4.5-4.6s3.9 1.6 4.5 4.6M13.8 15.9c2.9-.4 5.4 1.2 6.2 4.1"/></svg></div>
              <h3>Meet and greets</h3>
              <p>Meet in person and let your pets say hello before any care is booked.</p>
            </div>
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h4"/></svg></div>
              <h3>Pet care instructions</h3>
              <p>Routines, feeding and care notes travel with every booking.</p>
            </div>
            <div className="safety-item">
              <div className="ic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8c-1.2 0-2.4-.3-3.4-.7L4 20l.8-3.4A8 8 0 1 1 21 12Z"/><path d="M8.5 11h7M8.5 14h4"/></svg></div>
              <h3>Messaging in the app</h3>
              <p>Chat safely inside the app before, during and after a swap.</p>
            </div>
          </div>
          <p className="safety-note" data-reveal>Look for verification badges, read profiles and reviews, and take time to get to know each other before you confirm a swap. Care only happens when you feel fully comfortable.</p>
        </div>
      </section>

        <section className="community" id="community">
        <div className="wrap">
          <div className="comm-grid" data-reveal>
            {wall.length > 0 && (
              <div className="family-wall">
                {wall.map((p) => <Image key={p.src} src={p.src} alt={p.alt} width={400} height={400} sizes="(min-width: 760px) 116px, 20vw" />)}
              </div>
            )}
            <div className="comm-text">
              <h2>Built by neighbors. Growing together.</h2>
              <p>5,100+ memberships across our Facebook and Nextdoor communities.</p>
              <div className="comm-groups">
                <p className="comm-groups-label">Join your local group</p>
                <div className="comm-pills">
                  {GROUPS.map(([name, href]) => (
                    <a className="comm-pill" key={href} href={href} target="_blank" rel="noopener">{name}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

        <section id="story">
        <div className="wrap">
          <div className="story-inner" data-reveal>
            <h2>It started with Angelica.</h2>
            <div className="story-row">
              <Image className="story-photo" src="/images/home/angelica.jpg" alt="Angelica, Julia's cream French Bulldog" width={640} height={640} sizes="170px" />
              <div className="story-text">
                <p>Every time I planned a trip, I faced the same question. Who could I trust to care for my dog, Angelica?</p>
                <p>Boarding was expensive, and finding someone I felt comfortable with was not always easy.</p>
                <p>Then I realized there were so many pet owners around me facing exactly the same problem. What if we could simply help each other?</p>
                <p>That is how ThePetSwap was born. A community where looking after someone else&apos;s pet means someone can be there for yours.</p>
                <p>Jinming, the developer who built the app with me, made it real.</p>
                <p className="sign">Julia<small>Founder of ThePetSwap</small></p>
              </div>
            </div>
          </div>
        </div>
      </section>

        <section className="faq" id="faq">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Questions, answered</h2>
          </div>
          <div className="faq-list" data-reveal>
            {faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}<span className="plus" aria-hidden="true">+</span></summary>
                <div className="ans"><p>{f.a}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

        <section className="final" id="join">
        <div className="wrap">
          <div data-reveal>
            <h2><span>Earn points.</span><span>Swap pet care.</span><span>Save money.</span></h2>
            <p>Join a community of neighbors helping each other care for the pets they love.</p>
            <div className="cta-row">
              <AndroidButton />
              <NotifyButton />
            </div>
            <p className="free-line">Free to join. No credit card required.</p>
          </div>
        </div>
      </section>

    </main>
      </NotifyProvider>
      <HomeFooter />
    </div>
  );
}
