"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";



const cx = (base, on) => (on ? base + " is-active" : base);

// Marks the menu item for the current page (same behaviour as the static site).
const isOn = (cur, hrefs) =>
  hrefs.some((h) => (h === "/" ? cur === "/" : cur === h || cur.startsWith(h))) ||
  (hrefs[0] && hrefs[0].startsWith("/services/") && cur.startsWith("/services"));

export default function Header() {
  let cur = usePathname() || "/";
  if (!cur.endsWith("/")) cur += "/";
  return (
    <header className="nav nav--over is-top" id="nav">
      <div className="nav__inner">
        <Link href="/" aria-label="GEMM home" className="logo" aria-current={cur === "/" ? "page" : undefined} prefetch={false}>
          <svg className="logo__mark" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.6"></circle>
            <ellipse cx="16" cy="16" rx="5.5" ry="13" fill="none" stroke="currentColor" strokeWidth="1.6"></ellipse>
            <path d="M3 16h26M5.5 9h21M5.5 23h21" stroke="currentColor" strokeWidth="1.6" fill="none"></path>
          </svg>
          {" "}
          <span className="logo__word">
            GEM
            <b>
              M
            </b>
          </span>
        </Link>
        <nav className="menu" id="menu" aria-label="Primary">
          <ul className="menu__list">
            <li>
              <Link href="/" className={cx("menu__link", isOn(cur, ["/"]))} aria-current={cur === "/" ? "page" : undefined} prefetch={false}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about/" className={cx("menu__link", isOn(cur, ["/about/"]))} aria-current={cur === "/about/" ? "page" : undefined} prefetch={false}>
                About
              </Link>
            </li>
            <li className="has-drop">
              <button aria-expanded="false" aria-haspopup="true" className={cx("menu__link menu__btn", isOn(cur, ["/services/management-consulting/", "/services/business-consulting/", "/services/management-analysis/", "/services/private-equity/", "/services/private-placement/", "/services/finance-management/", "/services/emerging-market-managers/", "/services/us-eu-trading/"]))}>
                {" Services "}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
              <div className="drop">
                <div className="drop__col">
                  <p className="drop__head">
                    Advisory
                  </p>
                  <Link href="/services/management-consulting/" aria-current={cur === "/services/management-consulting/" ? "page" : undefined} prefetch={false}>
                    Management consulting
                  </Link>
                  {" "}
                  <Link href="/services/business-consulting/" aria-current={cur === "/services/business-consulting/" ? "page" : undefined} prefetch={false}>
                    Business consulting
                  </Link>
                  {" "}
                  <Link href="/services/management-analysis/" aria-current={cur === "/services/management-analysis/" ? "page" : undefined} prefetch={false}>
                    Analysis and evaluation
                  </Link>
                </div>
                <div className="drop__col">
                  <p className="drop__head">
                    Capital
                  </p>
                  <Link href="/services/private-equity/" aria-current={cur === "/services/private-equity/" ? "page" : undefined} prefetch={false}>
                    Private equity
                  </Link>
                  {" "}
                  <Link href="/services/private-placement/" aria-current={cur === "/services/private-placement/" ? "page" : undefined} prefetch={false}>
                    Private placement
                  </Link>
                  {" "}
                  <Link href="/services/finance-management/" aria-current={cur === "/services/finance-management/" ? "page" : undefined} prefetch={false}>
                    Finance management
                  </Link>
                </div>
                <div className="drop__col">
                  <p className="drop__head">
                    Global trade
                  </p>
                  <Link href="/services/emerging-market-managers/" aria-current={cur === "/services/emerging-market-managers/" ? "page" : undefined} prefetch={false}>
                    Emerging market managers
                  </Link>
                  {" "}
                  <Link href="/services/us-eu-trading/" aria-current={cur === "/services/us-eu-trading/" ? "page" : undefined} prefetch={false}>
                    US and EU trading
                  </Link>
                </div>
              </div>
            </li>
            <li className="has-drop">
              <button aria-expanded="false" aria-haspopup="true" className={cx("menu__link menu__btn", isOn(cur, ["/entrepreneurs/", "/innovator-of-the-year/"]))}>
                {" Entrepreneurs "}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
              <div className="drop drop--small">
                <div className="drop__col">
                  <Link href="/entrepreneurs/" aria-current={cur === "/entrepreneurs/" ? "page" : undefined} prefetch={false}>
                    For entrepreneurs
                  </Link>
                  {" "}
                  <Link href="/innovator-of-the-year/" aria-current={cur === "/innovator-of-the-year/" ? "page" : undefined} prefetch={false}>
                    Innovator of the Year
                  </Link>
                </div>
              </div>
            </li>
            <li>
              <Link href="/plans/" className={cx("menu__link", isOn(cur, ["/plans/"]))} aria-current={cur === "/plans/" ? "page" : undefined} prefetch={false}>
                Plans
              </Link>
            </li>
            <li>
              <Link href="/blog/" className={cx("menu__link", isOn(cur, ["/blog/"]))} aria-current={cur === "/blog/" ? "page" : undefined} prefetch={false}>
                Blog
              </Link>
            </li>
            <li className="has-drop">
              <button aria-expanded="false" aria-haspopup="true" className={cx("menu__link menu__btn", isOn(cur, ["/forum/", "/members/"]))}>
                {" Forum "}
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </button>
              <div className="drop drop--small">
                <div className="drop__col">
                  <Link href="/forum/" aria-current={cur === "/forum/" ? "page" : undefined} prefetch={false}>
                    Forum overview
                  </Link>
                  {" "}
                  <Link href="/members/" aria-current={cur === "/members/" ? "page" : undefined} prefetch={false}>
                    Members
                  </Link>
                </div>
              </div>
            </li>
            <li>
              <Link href="/webinar/" className={cx("menu__link", isOn(cur, ["/webinar/"]))} aria-current={cur === "/webinar/" ? "page" : undefined} prefetch={false}>
                Webinar
              </Link>
            </li>
          </ul>
          <div className="menu__actions">
            <div className="lang">
              <label className="sr" htmlFor="lang">
                Language
              </label>
              {" "}
              <select id="lang">
                <option>
                  EN
                </option>
                <option>
                  ES
                </option>
                <option>
                  FR
                </option>
                <option>
                  DE
                </option>
                <option>
                  AR
                </option>
                <option>
                  ZH
                </option>
              </select>
            </div>
            <Link href="/login/" className="btn btn--ghost" aria-current={cur === "/login/" ? "page" : undefined} prefetch={false}>
              Login
            </Link>
            {" "}
            <Link href="/plans/" className="btn btn--gold" aria-current={cur === "/plans/" ? "page" : undefined} prefetch={false}>
              Join free
            </Link>
          </div>
        </nav>
        <button id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu" className="burger">
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
