import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";
import { LogoFacets } from "./Hero";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { whatsappMessages } from "@/data/site";
import { advisor } from "@/data/testimonials";

/** The same form again, for people who read to the end before deciding. */
export function Closing() {
  return (
    <section className="section relative overflow-hidden bg-marigold">
      <LogoFacets className="absolute -left-40 -top-24 w-[34rem]" />
      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center lg:gap-16">
        <div>
          <span className="relative block h-24 w-24 overflow-hidden rounded-full bg-sky lg:h-32 lg:w-32">
            <Image src={advisor.avatar} alt="" fill sizes="128px" className="object-cover" />
          </span>
          <h2 className="mt-6 max-w-[34rem] text-title font-extrabold">
            Find out what your home could free up
          </h2>
          <p className="mt-4 max-w-[30rem] text-lg leading-relaxed">
            Your enquiry goes to Dexter, who founded The Loan Connection and has advised thousands of
            homeowners.
          </p>
          <WhatsAppLink
            message={whatsappMessages.general}
            className="mt-6 inline-flex h-14 items-center gap-2.5 rounded-control bg-white px-5 font-bold hover:bg-marigold-pale"
          >
            I&rsquo;d rather WhatsApp
          </WhatsAppLink>
        </div>
        <EnquiryForm id="enquire-end" />
      </div>
    </section>
  );
}
