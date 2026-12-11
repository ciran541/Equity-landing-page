import { HiCheck, HiXMark } from "react-icons/hi2";
import { badReasons, goodReasons, type Item } from "@/data/uses";

export function Uses() {
  return (
    <section className="section">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr] lg:items-start">
        <div>
          <h2 className="text-title font-extrabold">What people use it for</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {goodReasons.map((item) => (
              <Entry key={item.title} item={item} icon={<HiCheck className="stroke-current stroke-1 text-[#1C7F6C]" />} />
            ))}
          </ul>
        </div>

        <div className="rounded-card bg-sky p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight">When we&rsquo;ll tell you not to</h2>
          <ul className="mt-6 space-y-6">
            {badReasons.map((item) => (
              <Entry key={item.title} item={item} icon={<HiXMark className="stroke-current stroke-1 text-[#B3261E]" />} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Entry({ item, icon }: { item: Item; icon: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[1.5rem_1fr] gap-x-2">
      <span aria-hidden className="pt-1 text-xl">
        {icon}
      </span>
      <div>
        <h3 className="text-lg font-bold">{item.title}</h3>
        <p className="mt-1 leading-relaxed text-ink-soft">{item.copy}</p>
      </div>
    </li>
  );
}
