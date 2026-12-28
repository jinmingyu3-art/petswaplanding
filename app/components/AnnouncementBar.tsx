export default function AnnouncementBar() {
  return (
    <div className="bg-brand text-white">
      <div className="max-w-content mx-auto flex items-center justify-center gap-4 px-4 py-2">
        <span>Get 300 welcome points when you verify your ID and address.</span>
        <a
          href="https://play.google.com/store/apps/details?id=com.thepetswap.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-[#eaf5f0] px-4 py-2 font-semibold text-brand shadow-soft hover:brightness-95"
        >
          Get the app
        </a>
      </div>
    </div>
  );
}
