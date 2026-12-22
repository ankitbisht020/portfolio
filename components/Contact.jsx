import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { BiLoaderAlt } from "react-icons/bi";
import { FiCalendar, FiCopy, FiMail, FiPhone, FiSend } from "react-icons/fi";
import SectionWrapper from "./SectionWrapper";
import { ToastContainer, toast } from 'react-toastify';
import emailjs from "@emailjs/browser";
import 'react-toastify/dist/ReactToastify.css';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, hasLink } from "@/lib/site";
import { copyText } from "@/lib/scroll";

// EmailJS keys: set these in Vercel → Settings → Environment Variables.
// The fallbacks keep the current behaviour working until you do.
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_ov8o4ad';
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_g5os26u';
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'wMX7YdNbKjzQHUZGt';
// Optional second template that emails the visitor a "we got your message" reply.
const EMAILJS_AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID || 'template_xuejucc';

const OTHER = 'Something else';
const EMPTY = { name: "", email: "", projectType: "", budget: "", message: "" };
const field = "w-full outline-none focus:ring-2 focus:ring-violet-500 bg-gray-100 dark:bg-grey-900 placeholder-gray-400 rounded-lg py-3 px-4";

const Contact = ({ services = [], freelance = {}, callUrl = "" }) => {
    const [values, setValues] = useState(EMPTY);
    const [loading, setLoading] = useState(false);
    const { resolvedTheme } = useTheme();

    const projectTypes = [...services.map((s) => s.title).filter(Boolean), OTHER];
    const budgets = freelance.budgets || [];
    const responseTime = freelance.responseTime;
    const nextSteps = [
        responseTime ? `I reply within ${responseTime}` : 'I reply with a few questions',
        hasLink(callUrl) ? 'We talk it through on a short call' : 'We talk through the details',
        'You get a clear plan and quote',
    ];

    // "Get a quote" on a service card picks that service here.
    useEffect(() => {
        const onSelect = (e) => setValues((v) => ({ ...v, projectType: e.detail }));
        window.addEventListener("select-service", onSelect);
        return () => window.removeEventListener("select-service", onSelect);
    }, []);

    const copyEmail = async () => {
        (await copyText(CONTACT_EMAIL)) ? toast.success("Email copied!") : toast.info(CONTACT_EMAIL);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, projectType, budget, message } = values;

        if (!name.trim() || !email.trim() || !message.trim()) {
            toast.warning("Please add your name, email and a short message.");
            return;
        }

        setLoading(true);

        // Project type and budget are also added to the message text, so they show up
        // in the email even if the EmailJS template does not use the new fields.
        const details = [projectType && `Project type: ${projectType}`, budget && `Budget: ${budget}`].filter(Boolean).join("\n");
        const params = {
            from_name: name,
            from_email: email,
            project_type: projectType || "Not specified",
            budget: budget || "Not specified",
            message: details ? `${details}\n\n${message}` : message,
        };
        const options = { publicKey: EMAILJS_PUBLIC_KEY };

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, options)
            .then(() => {
                // Best effort: a failed auto-reply must not turn a delivered message into an error.
                if (EMAILJS_AUTOREPLY_TEMPLATE_ID) {
                    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, params, options)
                        .catch((error) => console.error("Auto-reply failed:", error));
                }
                setValues(EMPTY);
                setLoading(false);
                toast.success("Thanks! Your message is on its way. I'll get back to you soon.");
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
                toast.error(`Couldn't send the message. Please email me at ${CONTACT_EMAIL}.`);
            });
    };

    const handleChange = (e) => {
        setValues((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <SectionWrapper id="contact" className="mb-16 mx-4 lg:mx-0 py-8">
            <h2 className="text-center text-4xl">Let&apos;s work together</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
                Tell me about your project and I&apos;ll get back to you with next steps.
            </p>
            <ToastContainer position="bottom-center" theme={resolvedTheme === "dark" ? "dark" : "light"} />

            <div className="w-full lg:w-5/6 2xl:w-3/4 mt-10 md:mt-14 mx-auto grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-10">
                <aside className="relative overflow-hidden flex flex-col gap-6 rounded-2xl p-6 md:p-8 bg-grey-900 dark:bg-grey-800 dark:border dark:border-violet-900/40 text-white">
                    <div aria-hidden="true" className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-600/40 blur-3xl" />
                    <div className="relative">
                        <h3 className="text-2xl font-semibold">Have a project in mind?</h3>
                        <p className="mt-2 text-sm text-gray-400">Here is what happens after you send a message.</p>
                    </div>

                    <ol className="relative space-y-4">
                        {nextSteps.map((step, i) => (
                            <li key={step} className="flex items-center gap-3 text-sm md:text-base">
                                <span className="grid place-items-center h-8 w-8 shrink-0 rounded-full bg-violet-600 font-semibold text-sm tabular-nums">{i + 1}</span>
                                {step}
                            </li>
                        ))}
                    </ol>

                    <div className="relative mt-auto flex flex-col gap-2 text-sm">
                        <div className="flex items-center gap-2">
                            <a href={`mailto:${CONTACT_EMAIL}`} className="flex-1 min-w-0 flex items-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <FiMail className="shrink-0" /> <span className="truncate">{CONTACT_EMAIL}</span>
                            </a>
                            <button type="button" onClick={copyEmail} aria-label="Copy email address" className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                                <FiCopy />
                            </button>
                        </div>
                        <a href={CONTACT_PHONE_HREF} className="flex items-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                            <FiPhone /> {CONTACT_PHONE}
                        </a>
                        {hasLink(callUrl) && (
                            <a href={callUrl} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white text-violet-800 font-medium hover:shadow-xl transition-shadow">
                                <FiCalendar /> Book a call
                            </a>
                        )}
                    </div>
                </aside>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl p-6 md:p-8 bg-white dark:bg-grey-800">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <input onChange={handleChange} value={values.name} name="name" aria-label="Your name" type="text" autoComplete="name" placeholder="Your name *" className={field} />
                        <input onChange={handleChange} value={values.email} name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email *" className={field} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <select onChange={handleChange} value={values.projectType} name="projectType" aria-label="Project type" className={`${field} ${values.projectType ? "" : "text-gray-400"}`}>
                            <option value="">What do you need?</option>
                            {projectTypes.map((t) => <option key={t} value={t} className="text-black dark:text-white">{t}</option>)}
                        </select>
                        {budgets.length > 0 && (
                            <select onChange={handleChange} value={values.budget} name="budget" aria-label="Budget" className={`${field} ${values.budget ? "" : "text-gray-400"}`}>
                                <option value="">Budget (optional)</option>
                                {budgets.map((b) => <option key={b} value={b} className="text-black dark:text-white">{b}</option>)}
                            </select>
                        )}
                    </div>
                    <textarea onChange={handleChange} value={values.message} name="message" aria-label="Message" rows={5} placeholder="Tell me about your project: what you want to build, who it's for and when you need it. *" className={`${field} resize-none`} />
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Your details are only used to reply to you.</p>
                        <button disabled={loading} className="flex items-center justify-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 transition-colors text-white rounded-lg disabled:cursor-not-allowed disabled:opacity-80">
                            {loading ? <>Sending <BiLoaderAlt className="animate-spin" /></> : <>Send message <FiSend /></>}
                        </button>
                    </div>
                </form>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
