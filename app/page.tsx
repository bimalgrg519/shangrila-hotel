import Image from "next/image";

export default function Home() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-black text-white">
      <Image
        src="/hero.png"
        alt="Architectural rendering of Shangrila Hotel in Kathmandu"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-black/35" />
      <div className="absolute inset-0 bg-white/10" />

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 py-7 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between gap-6 text-sm font-bold">
          <p>Shangrila Hotel</p>
          <div className="hidden items-center gap-4 sm:flex">
            <a className="hover:underline" href="tel:+9779712090849">
              +977 9712090849
            </a>
            <span className="h-4 w-px bg-white/70" />
            <a className="hover:underline" href="tel:+97714500036">
              01-4500036
            </a>
            <span className="h-4 w-px bg-white/70" />
            <a className="hover:underline" href="mailto:contact@shangrilahotel.com">
              contact@shangrilahotel.com
            </a>
          </div>
        </header>

        <div className="flex flex-1 items-center py-20 sm:py-24">
          <div className="max-w-3xl">
            <h1 className="text-6xl leading-[1.05] font-bold tracking-normal sm:text-7xl">
              We&apos;re coming soon
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 font-semibold text-white/85 sm:text-lg">
              Our website is currently being crafted to provide a seamless booking and guest
              experience at Shangrila Hotel.
            </p>

            {/* <div className="mt-12">
              <p className="mb-4 text-xs font-bold text-white/80">Stay connected</p>
              <div className="flex flex-wrap gap-3">
                <a
                  aria-label="Call Shangrila Hotel"
                  className="grid size-11 place-items-center rounded-full bg-white text-xs font-bold text-black transition hover:bg-white/85"
                  href="tel:+9779712090849"
                >
                  Ph
                </a>
                <a
                  aria-label="Email Shangrila Hotel"
                  className="grid size-11 place-items-center rounded-full bg-white text-xs font-bold text-black transition hover:bg-white/85"
                  href="mailto:contact@shangrilahotel.com"
                >
                  Em
                </a>
                <a
                  aria-label="Visit Shangrila Hotel website"
                  className="grid size-11 place-items-center rounded-full bg-white text-xs font-bold text-black transition hover:bg-white/85"
                  href="https://www.shangrilahotel.com"
                >
                  Web
                </a>
                <a
                  aria-label="Find Shangrila Hotel location"
                  className="grid size-11 place-items-center rounded-full bg-white text-xs font-bold text-black transition hover:bg-white/85"
                  href="https://www.google.com/maps/search/?api=1&query=Baluwatar-04%2C%20Kathmandu%2C%20Nepal"
                >
                  Map
                </a>
              </div>
            </div> */}
          </div>
        </div>

        <footer className="flex flex-col gap-3 pb-2 text-sm font-semibold text-white/85 sm:flex-row sm:items-center sm:justify-between">
          <address className="not-italic">Baluwatar-04, Kathmandu, Nepal</address>
          <div className="flex flex-col gap-2 sm:hidden">
            <a className="hover:underline" href="tel:+9779712090849">
              +977 9712090849
            </a>
            <a className="hover:underline" href="tel:+97714500036">
              01-4500036
            </a>
            <a className="hover:underline" href="mailto:contact@shangrilahotel.com">
              contact@shangrilahotel.com
            </a>
            <a className="hover:underline" href="https://www.shangrilahotel.com">
              www.shangrilahotel.com{" "}
            </a>
          </div>
          <p>© 2026 Shangrila Hotel</p>
        </footer>
      </section>
    </main>
  );
}
