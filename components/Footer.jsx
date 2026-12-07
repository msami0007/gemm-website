import Link from "next/link";

export default function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="foot__strip">
        <div className="foot__strip-inner">
          <h2 className="foot__cta-title">
            Ready to grow with GEMM?
          </h2>
          <form className="foot__form" id="footForm" noValidate>
            <label className="sr" htmlFor="footEmail">
              Your email
            </label>
            {" "}
            <input id="footEmail" name="email" type="email" placeholder="Your email" autoComplete="email" required />
            {" "}
            <button className="btn btn--gold" type="submit">
              Get in touch
            </button>
            <p className="foot__msg" id="footMsg" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
      <div className="foot__main">
        <div className="foot__grid">
          <div className="foot__brand">
            <Link className="logo" href="/" aria-label="GEMM home" prefetch={false}>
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
            <p className="foot__tag">
              Global Emerging Market Manager
            </p>
            <address className="foot__addr">
              <a href="tel:+18447104941">
                (844) 710-4941
              </a>
              {" "}
              <a href="mailto:info@gemm.me">
                info@gemm.me
              </a>
              {" "}
              <span>
                500 Capitol Mall, Suite 2350
                <br />
                Sacramento, CA
              </span>
              {" "}
              <span className="foot__hours">
                Mon to Fri, 9 am to 5 pm
              </span>
            </address>
          </div>
          <nav className="foot__col" aria-label="Explore">
            <h3 className="foot__h">
              Explore
            </h3>
            <ul>
              <li>
                <Link href="/" prefetch={false}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about/" prefetch={false}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/services/" prefetch={false}>
                  Our services
                </Link>
              </li>
              <li>
                <Link href="/entrepreneurs/" prefetch={false}>
                  Entrepreneurs
                </Link>
              </li>
              <li>
                <Link href="/plans/" prefetch={false}>
                  Plans
                </Link>
              </li>
              <li>
                <Link href="/contact/" prefetch={false}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <nav className="foot__col" aria-label="Community">
            <h3 className="foot__h">
              Community
            </h3>
            <ul>
              <li>
                <Link href="/forum/" prefetch={false}>
                  Forum
                </Link>
              </li>
              <li>
                <Link href="/blog/" prefetch={false}>
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/webinar/" prefetch={false}>
                  Webinar
                </Link>
              </li>
              <li>
                <Link href="/application/" prefetch={false}>
                  GEMM application
                </Link>
              </li>
              <li>
                <Link href="/private-equity-application/" prefetch={false}>
                  Private equity application
                </Link>
              </li>
            </ul>
          </nav>
          <nav className="foot__col" aria-label="Documents">
            <h3 className="foot__h">
              Documents
            </h3>
            <ul>
              <li>
                <a href="https://gemm.me/wp-content/uploads/2023/05/GEMM-Brochure-.pdf" target="_blank" rel="noopener">
                  GEMM brochure
                </a>
              </li>
              <li>
                <a href="https://gemm.me/wp-content/uploads/2023/05/GEMM.pdf-NDA51523.pdf" target="_blank" rel="noopener">
                  NDA
                </a>
              </li>
              <li>
                <a href="https://gemm.me/wp-content/uploads/2026/04/GEMM-Outlook_2026-1.pdf" target="_blank" rel="noopener">
                  GEMM Outlook 2026
                </a>
              </li>
              <li>
                <Link href="/diversity-and-inclusion/" prefetch={false}>
                  Diversity and inclusion statement
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="foot__bottom">
          <p className="foot__legal">
            <span>
              {"© 2026 GEMM. Sponsored by Daniel, Russell & Charles Co., LLC."}
            </span>
            {" "}
            <Link href="/privacy-policy/" prefetch={false}>
              Privacy policy
            </Link>
            {" "}
            <Link href="/terms-of-use/" prefetch={false}>
              Terms of use
            </Link>
            {" "}
            <Link href="/cookie-policy/" prefetch={false}>
              Cookie policy
            </Link>
            {" "}
            <Link href="/kyc/" prefetch={false}>
              KYC
            </Link>
          </p>
          <ul className="foot__social" aria-label="Social media">
            <li>
              <a className="foot__soc" href="https://www.facebook.com/profile.php?id=100093536892796" target="_blank" rel="noopener" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 8h2V5h-2.5C11.6 5 10.5 6.3 10.5 8.2V10H8v3h2.5v7h3v-7H16l.5-3h-3V8.5c0-.3.2-.5.5-.5z" fill="currentColor"></path>
                </svg>
              </a>
            </li>
            <li>
              <a className="foot__soc" href="https://twitter.com/GEMMGlobal" target="_blank" rel="noopener" aria-label="X">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.5 4h3l-6.6 7.6L21.5 20h-5.9l-4.6-5.9L5.7 20h-3l7.1-8.1L2.5 4h6l4.1 5.4L17.5 4zm-1 14.3h1.6L7.6 5.6H5.9l10.6 12.7z" fill="currentColor"></path>
                </svg>
              </a>
            </li>
            <li>
              <a className="foot__soc" href="https://www.instagram.com/drcco/" target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.7"></rect>
                  <circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.7"></circle>
                  <circle cx="16.9" cy="7.1" r="1.1" fill="currentColor"></circle>
                </svg>
              </a>
            </li>
            <li>
              <a className="foot__soc" href="https://www.linkedin.com/company/globalemergingmarketmanager" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 9H4v11h2.5V9zM5.2 4.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM20 20h-2.5v-5.6c0-1.5-.5-2.4-1.8-2.4s-2 .9-2 2.4V20h-2.5V9h2.4v1.3c.4-.7 1.3-1.5 2.8-1.5 2 0 3.6 1.2 3.6 4V20z" fill="currentColor"></path>
                </svg>
              </a>
            </li>
            <li>
              <a className="foot__soc" href="https://www.youtube.com/channel/UCDoQbA_Y40JPQ4JU9dWAjDQ" target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 8.2a2.4 2.4 0 00-1.7-1.7C17.8 6 12 6 12 6s-5.8 0-7.3.5A2.4 2.4 0 003 8.2c-.5 1.5-.5 3.8-.5 3.8s0 2.3.5 3.8a2.4 2.4 0 001.7 1.7C6.2 18 12 18 12 18s5.8 0 7.3-.5a2.4 2.4 0 001.7-1.7c.5-1.5.5-3.8.5-3.8s0-2.3-.5-3.8zM10 15V9l5 3-5 3z" fill="currentColor"></path>
                </svg>
              </a>
            </li>
            <li>
              <a className="foot__soc" href="https://gemm.me/feed/" target="_blank" rel="noopener" aria-label="RSS feed">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="6.5" cy="17.5" r="1.7" fill="currentColor"></circle>
                  <path d="M5 11a8 8 0 018 8M5 5.5A13.5 13.5 0 0118.5 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
