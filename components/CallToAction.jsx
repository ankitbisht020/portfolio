import Link from "next/link";
import { Link as ScrollLink } from "react-scroll";
import { BiLinkExternal } from "react-icons/bi";
import { FiCalendar, FiSend } from "react-icons/fi";
import SectionWrapper from "./SectionWrapper";
import { hasLink } from "@/lib/site";

// Client-facing call to action shown just before the contact form.
const CallToAction = ({ about = {}, titles = [], freelance = {}, services = [] }) => {
  const role = about.title || "Developer";
  const available = freelance.available !== false;
  const offers = services.map((s) => s.title).filter(Boolean).slice(0, 4);
  const focus = offers.length ? offers : titles.slice(0, 4);

  return (
    <SectionWrapper
      id="cta"
      className="xl:max-w-6xl my-24 lg:mx-10 xl:mx-auto mx-4 relative overflow-hidden flex flex-col md:flex-row gap-8 md:gap-10 items-center bg-gradient-to-r from-violet-700 to-purple-700 text-white rounded-2xl p-6 md:p-8 lg:px-12 lg:py-16 z-10"
    >
      <div className="flex flex-col md:w-1/2 lg:w-3/5">
        <h2 className="text-2xl lg:text-4xl font-extrabold">
          Got an idea? Let&apos;s ship it.
        </h2>
        <p className="text-sm md:text-base mt-3 md:mt-5 text-violet-100 max-w-lg">
          From a landing page to a full product with APIs and AI features, I take projects from idea to launch. Tell me what you are building and I will reply with next steps.
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-6">
          <ScrollLink
            to="contact"
            offset={-60}
            smooth={true}
            duration={500}
            className="cursor-pointer py-2 px-4 bg-white text-black rounded-lg w-fit flex items-center gap-2 hover:shadow-xl transition-shadow"
          >
            <FiSend />
            Start a project
          </ScrollLink>
          {hasLink(about.callUrl) && (
            <Link
              href={about.callUrl}
              target="_blank"
              className="py-2 px-4 bg-violet-800 rounded-lg w-fit flex items-center gap-2 hover:bg-violet-900 transition-all"
            >
              <FiCalendar />
              Book a call
            </Link>
          )}
          {hasLink(about.resumeUrl) && (
            <Link
              href={about.resumeUrl}
              target="_blank"
              className="py-2 px-4 bg-violet-800 rounded-lg w-fit flex items-center gap-2 hover:bg-violet-900 transition-all"
            >
              View resume
              <BiLinkExternal />
            </Link>
          )}
        </div>
      </div>

      <pre
        aria-hidden="true"
        className="w-full md:w-1/2 lg:w-2/5 rounded-xl bg-grey-900/90 text-[13px] leading-relaxed p-5 font-mono text-gray-200 overflow-x-auto shadow-2xl"
      >
<span className="text-violet-400">const</span> <span className="text-sky-300">freelancer</span> = {"{"}{"\n"}
{"  "}role: <span className="text-emerald-300">&quot;{role}&quot;</span>,{"\n"}
{"  "}offers: [{"\n"}
{focus.map((t, i) => (
  <span key={t}>{"    "}<span className="text-emerald-300">&quot;{t}&quot;</span>{i < focus.length - 1 ? "," : ""}{"\n"}</span>
))}
{"  "}],{"\n"}
{"  "}available: <span className="text-amber-300">{String(available)}</span>,{"\n"}
{"  "}ships: <span className="text-amber-300">true</span>,{"\n"}
{"}"};
      </pre>
    </SectionWrapper>
  );
};

export default CallToAction;
