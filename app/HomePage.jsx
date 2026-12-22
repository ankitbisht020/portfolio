'use client';
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Impact from "@/components/Impact";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Testimonials from "@/components/Testimonials";
import Process from "@/components/Process";
import Socials from "@/components/Socials";
import Experiences from "@/components/experiences/Experiences";
import Terminal from "@/components/Terminal";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import CallToAction from "@/components/CallToAction";
import ScrollProgress from "@/components/ScrollProgress";
import { SeasonProvider } from "@/components/seasonal/SeasonProvider";
import Snowfall from "@/components/seasonal/Snowfall";
import Footer from "./Footer";

// Client-only pieces (they read the theme, keyboard and window on mount).
const Header = dynamic(() => import("./Header"), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const AskAI = dynamic(() => import("@/components/AskAI"), { ssr: false });

const HomePage = ({ data, aiEnabled = false, initialSeason = null }) => {
    const { freelance = {}, services = [], process: steps = [], faq = [], testimonials = [] } = data;

    return (
        <SeasonProvider initialSeason={initialSeason}>
            <ScrollProgress />
            <Snowfall />
            <Header logo={data.main.name} />
            <Hero mainData={data.main} freelance={freelance} />
            <Socials socials={data.socials || []} />
            <About aboutData={data.about} name={data.main.name} />
            <Services services={services} />
            <Impact stats={data.stats} achievements={data.achievements || []} data={data} />
            <Skills skillData={data.skills || []} />
            <Projects projectsData={data.projects || []} />
            <Testimonials testimonials={testimonials} />
            <Process steps={steps} />
            <Experiences experienceData={data.experiences || []} educationData={data.educations || []} />
            <Terminal data={data} />
            <FAQ faq={faq} aiEnabled={aiEnabled} />
            <CallToAction about={data.about} titles={data.main.titles || []} freelance={freelance} services={services} />
            <Contact services={services} freelance={freelance} callUrl={data.about?.callUrl} />
            <Footer socials={data.socials || []} name={data.main.name} />
            <CommandPalette data={data} aiEnabled={aiEnabled} />
            {aiEnabled && <AskAI name={data.main.name} />}
        </SeasonProvider>
    );
};

export default HomePage;
