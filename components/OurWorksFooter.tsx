import Link from "next/link";

export const OUR_WORKS_FAQS = [
  {
    question: "What kind of projects does SoftClinch build?",
    answer:
      "SoftClinch builds SAP support systems, custom business applications, ecommerce stores, business websites and WhatsApp automation. This page shows ten examples: six websites and four custom applications.",
  },
  {
    question: "Where is SoftClinch located?",
    answer:
      "SoftClinch is in Ashok Nagar, Chennai, Tamil Nadu 600083. The office is open Monday to Friday from 10 AM to 6 PM and Saturday from 10 AM to 2 PM.",
  },
  {
    question: "Which industries has SoftClinch built for?",
    answer:
      "The projects on this page cover fashion, grocery, home care, used oil recycling, car key services, architectural lighting, electrical supply, tyre workshops and SAP support.",
  },
  {
    question: "What is Inaiwazhi?",
    answer:
      "Inaiwazhi is SoftClinch's own WhatsApp Business platform. It gives sales and support teams one shared inbox, with automation and campaign tools, and is sold as a monthly subscription.",
  },
  {
    question: "Does SoftClinch provide SAP support as well as software development?",
    answer:
      "Yes. SoftClinch offers SAP implementation, rollout and L1 to L4 application management support (AMS), alongside custom application, website and ecommerce development.",
  },
  {
    question: "How do I start a project with SoftClinch?",
    answer:
      "Call +91 94456 79878 or use the contact page. Share what your business does, the problem you want solved and the systems you use today.",
  },
];

export function OurWorksFaq() {
  return (
    <section
      className="bg-white px-5 pt-6 pb-16 text-slate-900 sm:px-8 sm:pt-8 sm:pb-20 lg:px-12"
      aria-labelledby="our-works-faq"
    >
      <div className="mx-auto max-w-4xl">
        <h2
          id="our-works-faq"
          className="text-center text-3xl font-semibold tracking-tight"
        >
          Frequently asked questions
        </h2>
        <div className="mt-6 divide-y divide-slate-200 text-left">
          {OUR_WORKS_FAQS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer list-none pr-6 text-lg font-semibold marker:hidden">
                {item.question}
              </summary>
              <p className="mt-3 max-w-4xl leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OurWorksContact() {
  return (
    <section className="bg-white px-5 pb-4 text-slate-900 sm:px-8 sm:pb-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <aside className="rounded-3xl bg-[#111B2B] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Have a similar project in mind?
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-white/75">
              Tell us what your team does by hand today and we will discuss what
              to build.
            </p>
          </div>
          <div className="mt-6 flex shrink-0 flex-col items-start gap-3 sm:mt-0">
            <Link
              href="/contact/"
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-[#111B2B] transition hover:bg-slate-200"
            >
              Discuss your project
            </Link>
            <a
              href="tel:+919445679878"
              className="min-h-11 py-2 font-semibold text-white underline underline-offset-4"
            >
              Call +91 94456 79878
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
