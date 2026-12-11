import Image from "next/image";
import { banks } from "@/data/banks";
import { site } from "@/data/site";

/** Answers "what's the catch?" straight after the form: who pays, and why it's neutral. */
export function Banks() {
  return (
    <section className="section">
      <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <h2 className="text-title font-extrabold">
            We ask {site.bankCount}+ banks. You talk to one person.
          </h2>
          <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-ink-soft">
            You don&rsquo;t pay us anything. The banks do, and they all pay us the same fee, so
            there&rsquo;s no reason for us to push one over another. If your current loan is already
            the best you&rsquo;ll get, we&rsquo;ll tell you to keep it.
          </p>
        </div>
        <ul className="grid grid-cols-3 items-center gap-x-8 gap-y-9 sm:gap-x-12" aria-label="Some of the banks we compare">
          {banks.map((bank) => (
            <li key={bank.name}>
              <Image
                src={bank.logo}
                alt={bank.name}
                width={130}
                height={40}
                className="mx-auto h-8 w-full object-contain sm:h-10"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
