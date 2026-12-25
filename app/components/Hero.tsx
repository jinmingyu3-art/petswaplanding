import Image from "next/image";

export default function HeroFull() {
  return (
    <section className="relative h-screen w-full bg-black">
      <Image
        src="/images/petswap-hero.jpg"
        alt="Two neighbors meeting with their dogs for a PetSwap hand-off"
        fill
        priority
        className="object-cover hidden md:block opacity-50"
      />
      <Image
        src="/images/petswap-hero-mobile.jpg"
        alt="Two neighbors meeting with their dogs for a PetSwap hand-off"
        fill
        priority
        className="object-cover md:hidden opacity-50"
      />

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col ve h-full items-center justify-center text-center">
        <div className="flex mt-10 flex-col items-center">
          <div className="max-w-2xl px-4">
            <h1 className="text-4xl font-bold text-white md:text-6xl">
              Pet care from a neighbor. No cash needed.
            </h1>
            <p className="mt-4 rounded-xl font-semibold p-4 text-lg text-white">
              ThePetSwap is a free app for neighbors. You earn points when you
              walk, visit, board or sit for a neighbor&rsquo;s pet. You spend
              points when a neighbor cares for yours. No cash changes hands.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.thepetswap.app"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-brand px-5 py-3 font-semibold text-white shadow-soft hover:brightness-95"
              >
                Download the free Android app
              </a>
              <a
                href="#how-it-works"
                className="rounded-xl bg-[#eaf5f0] px-5 py-3 font-semibold text-brand shadow-soft hover:brightness-95"
              >
                How it works
              </a>
            </div>
            <p className="mt-3 text-sm text-white">
              Free on Google Play. No card needed.
            </p>
            <p className="mt-6 text-white">
              Started as a Nextdoor community of more than 1,000 pet owners in
              Los Angeles.
            </p>
          </div>
        </div>
        {/* <Image
          className="inset-0 z-[9999] rounded-xl mt-5"
          src="/images/banner_logo.png"
          alt="PetSwap logo"
          width={150}
          height={75}
        /> */}
      </div>
    </section>
  );
}
