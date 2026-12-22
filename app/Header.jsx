'use client';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { Link as ScrollLink } from 'react-scroll';

import { FiSun, FiMoon, FiCommand, FiSearch } from 'react-icons/fi';
import { FaNodeJs, FaRegSnowflake } from 'react-icons/fa';
import { CgClose, CgMenuRight } from 'react-icons/cg';
import { useSeason } from '@/components/seasonal/SeasonProvider';
import SantaHat from '@/components/seasonal/SantaHat';

const navs = ['home', 'about', 'services', 'projects', 'experience'];

// Only rendered while a season is active (see lib/season.js).
const SnowToggle = ({ snow, toggleSnow, className = '' }) => (
  <button
    type="button"
    onClick={toggleSnow}
    aria-label={snow ? 'Turn snow off' : 'Turn snow on'}
    aria-pressed={snow}
    title={snow ? 'Turn snow off' : 'Let it snow'}
    className={`p-1.5 rounded-full cursor-pointer transition-colors ${snow ? 'text-sky-500 dark:text-sky-300' : 'text-gray-400'} ${className}`}
  >
    <FaRegSnowflake />
  </button>
);

const openCommandPalette = () => window.dispatchEvent(new Event('open-command-palette'));

export default function Header({ logo }) {
  const [navCollapse, setNavCollapse] = useState(true);
  const [scroll, setScroll] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const updateScroll = () => setScroll(window.scrollY >= 90);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const { season, config, snow, toggleSnow } = useSeason();

  const logoMark = (
    <span className="relative inline-flex">
      {logo === 'Ankit Bisht'
        ? <FaNodeJs size={28} aria-label={logo} />
        : <span className="text-lg font-medium">{logo.split(' ')[0]}</span>}
      {config?.hat && <SantaHat className="absolute -top-3 -left-2.5 w-6 animate-hat-drop" />}
    </span>
  );

  return (
    <header
      className={`backdrop-filter backdrop-blur-lg ${
        scroll ? 'border-b bg-white bg-opacity-40' : 'border-b-0'
      } dark:bg-grey-900 dark:bg-opacity-40 border-gray-200 dark:border-b-0 z-30 min-w-full flex flex-col fixed`}
    >
      <nav className="lg:w-11/12 2xl:w-4/5 w-full px-4 md:px-6 2xl:px-0 mx-auto py-4 hidden sm:flex items-center justify-between">
        <Link
          href={'/'}
          className="2xl:ml-6 hover:text-violet-700 hover:dark:text-violet-500 transition-colors duration-300"
        >
          {logoMark}
        </Link>

        <ul className="flex items-center gap-4 md:gap-5 lg:gap-8">
          {navs.map((e) => (
            <li key={e} className={e === 'home' ? 'hidden md:block' : undefined}>
              <ScrollLink
                className="hover:text-violet-700 hover:dark:text-violet-500 transition-colors capitalize cursor-pointer"
                activeClass="!text-violet-600 font-medium"
                to={e}
                spy={true}
                offset={-60}
                smooth={true}
                duration={500}
                isDynamic={true}
              >
                {e}
              </ScrollLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command menu"
              className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-grey-800 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-400 rounded-md p-1.5 lg:py-1 lg:pl-2 lg:pr-1.5 transition-colors"
            >
              <FiSearch />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden lg:flex items-center gap-0.5 whitespace-nowrap text-xs bg-gray-100 dark:bg-grey-800 rounded px-1.5 py-0.5">
                {isMac ? <FiCommand size={11} /> : 'Ctrl'} K
              </kbd>
            </button>
          </li>
          {season && (
            <li className="-mr-2 md:-mr-3 lg:-mr-5">
              <SnowToggle snow={snow} toggleSnow={toggleSnow} className="hover:bg-gray-100 hover:dark:bg-violet-700" />
            </li>
          )}
          <li>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="hover:bg-gray-100 hover:dark:bg-violet-700 p-1.5 rounded-full cursor-pointer transition-colors"
            >
              {resolvedTheme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
          </li>
          <li>
            <ScrollLink
              to="contact"
              spy={true}
              offset={-60}
              smooth={true}
              duration={500}
              isDynamic={true}
              className="cursor-pointer whitespace-nowrap text-sm font-medium py-2 px-4 rounded-md bg-violet-600 hover:bg-violet-700 dark:bg-violet-700 dark:hover:bg-violet-800 text-white shadow-md shadow-violet-600/20 transition-colors"
            >
              Hire me
            </ScrollLink>
          </li>
        </ul>
      </nav>

      <nav className="p-4 flex sm:hidden items-center justify-between">
        {logoMark}
        <div className="flex items-center gap-4">
          {season && <SnowToggle snow={snow} toggleSnow={toggleSnow} className="-mx-1.5" />}
          <button type="button" onClick={openCommandPalette} aria-label="Open command menu">
            <FiSearch size={19} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="bg-gray-100 dark:bg-violet-700 p-1.5 rounded-full cursor-pointer transition-colors"
          >
            {resolvedTheme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button type="button" onClick={() => setNavCollapse(false)} aria-label="Open menu">
            <CgMenuRight size={20} />
          </button>
        </div>
      </nav>

      <div
        className={`flex min-h-screen w-screen absolute md:hidden top-0 ${
          !navCollapse ? 'right-0' : 'right-[-100%]'
        } bottom-0 z-50 ease-in duration-300`}
      >
        <div className="w-1/4" onClick={() => setNavCollapse(true)}></div>

        <div className="flex flex-col p-4 gap-5 bg-gray-100/95 backdrop-filter backdrop-blur-sm dark:bg-grey-900/95 w-3/4">
          <button type="button" className="self-end my-2" onClick={() => setNavCollapse(true)} aria-label="Close menu">
            <CgClose size={20} />
          </button>

          {navs.map((e) => (
            <ScrollLink
              key={e}
              className="hover:text-purple-600 py-1.5 px-4 rounded transition-colors capitalize cursor-pointer"
              activeClass="!text-violet-600 font-medium"
              to={e}
              spy={true}
              offset={-60}
              smooth={true}
              duration={500}
              isDynamic={true}
              onClick={() => setNavCollapse(true)}
            >
              {e}
            </ScrollLink>
          ))}
          <ScrollLink
            to="terminal"
            offset={-60}
            smooth={true}
            duration={500}
            onClick={() => setNavCollapse(true)}
            className="hover:text-purple-600 py-1.5 px-4 rounded transition-colors cursor-pointer"
          >
            Terminal
          </ScrollLink>
          <ScrollLink
            to="contact"
            offset={-60}
            smooth={true}
            duration={500}
            onClick={() => setNavCollapse(true)}
            className="px-6 py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white text-center"
          >
            Hire me
          </ScrollLink>
        </div>
      </div>
    </header>
  );
}
