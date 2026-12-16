"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getHeaderConfig } from './config';

// Legacy class names that @jamiekyu/website-theme targets (with !important) to
// apply theme colors. Tailwind v4 generates no styles for them; they are hooks only.
const themeHooks = {
  header: 'wh-bg-white wh-shadow-sm wh-border-gray-200',
  title: 'wh-text-gray-900 hover:wh-text-gray-700',
  link: 'wh-text-gray-700 hover:wh-text-gray-900',
  divider: 'wh-border-gray-200',
};

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface HeaderProps {
  alwaysVisible?: boolean;
  title?: string;
  titleHref?: string;
  logoUrl?: string;
  navigationItems?: NavigationItem[];
  className?: string;
}

export default function Header({
  alwaysVisible,
  title,
  titleHref,
  logoUrl,
  navigationItems,
  className = ""
}: HeaderProps) {
  const config = getHeaderConfig();

  const finalAlwaysVisible = alwaysVisible ?? config.alwaysVisible ?? false;
  const finalTitle = title ?? config.title ?? "";
  const finalTitleHref = titleHref ?? config.titleHref ?? "/";
  const finalLogoUrl = logoUrl ?? config.logoUrl;
  const finalNavigationItems = navigationItems ?? config.navigationItems ?? [];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(finalAlwaysVisible);

  useEffect(() => {
    if (finalAlwaysVisible) {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollPosition = window.scrollY;

      setIsVisible(scrollPosition > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [finalAlwaysVisible]);

  const renderNavigationItem = (item: NavigationItem, isMobile = false) => {
    const baseClassName = `${themeHooks.link} wh:no-underline wh:text-gray-700 wh:hover:text-gray-900 wh:px-3 wh:py-2 wh:text-sm wh:font-medium ${
      isMobile ? '' : 'wh:transition-colors'
    }`;

    const handleClick = () => {
      if (isMobile) {
        setIsMenuOpen(false);
      }
    };

    if (item.external) {
      return (
        <a
          key={item.href}
          href={item.href}
          className={baseClassName}
          onClick={handleClick}
        >
          {item.label}
        </a>
      );
    }

    return (
      <Link
        key={item.href}
        href={item.href}
        className={baseClassName}
        onClick={handleClick}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <header className={`${themeHooks.header} wh:fixed wh:top-0 wh:left-0 wh:right-0 wh:z-50 wh:bg-white wh:shadow-xs wh:border-b wh:border-gray-200 wh:transition-transform wh:duration-300 ${
      isVisible ? 'wh:translate-y-0' : 'wh:-translate-y-full'
    } ${className}`}>
      <div className="wh:max-w-7xl wh:mx-auto wh:px-4 wh:sm:px-6 wh:lg:px-8">
        <div className="wh:flex wh:justify-between wh:items-center wh:h-16">
          {/* Logo */}
          <div className="wh:shrink-0">
            <Link
              href={finalTitleHref}
              className={`${themeHooks.title} wh-site-title wh:no-underline wh:flex wh:items-center wh:gap-3 wh:text-2xl wh:font-bold wh:text-gray-900 wh:hover:text-gray-700`}
            >
              {finalLogoUrl && (
                <img
                  src={finalLogoUrl}
                  alt={finalTitle || 'Logo'}
                  className="wh:h-16 wh:w-auto"
                />
              )}
              {finalTitle}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="wh:hidden wh:md:flex wh:space-x-8">
            {finalNavigationItems.map(item => renderNavigationItem(item))}
          </nav>

          {/* Mobile menu button */}
          <div className="wh:md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${themeHooks.link} wh:bg-transparent wh:border-0 wh:text-gray-700 wh:hover:text-gray-900 wh:p-2`}
            >
              <svg
                className="wh:h-6 wh:w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`${themeHooks.divider} wh:md:hidden wh:border-t wh:border-solid wh:border-gray-200 wh:pt-4 wh:pb-4`}>
            <div className="wh:flex wh:flex-col wh:space-y-2">
              {finalNavigationItems.map(item => renderNavigationItem(item, true))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
