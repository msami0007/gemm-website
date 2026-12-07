import Image from "next/image";

export const metadata = {
  title: { absolute: "Contact | GEMM" },
  description: "Contact Global Emerging Market Manager. Call (844) 710-4941, email info@gemm.me, or send us a message about your investment needs. Sacramento, California.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-2.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Contact
          </h1>
          <p className="phero__lead">
            We look forward to beginning a conversation to help you achieve your objectives and make the impact you desire.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="message" aria-labelledby="msgTitle">
        <div className="sec__inner contact__grid">
          <div className="contact__info">
            <h2 className="sec__title" id="msgTitle">
              Let’s collaborate!
            </h2>
            <dl className="cinfo">
              <div className="cinfo__row">
                <dt>
                  Phone
                </dt>
                <dd>
                  <a href="tel:+18447104941">
                    (844) 710-4941
                  </a>
                </dd>
              </div>
              <div className="cinfo__row">
                <dt>
                  Email
                </dt>
                <dd>
                  <a href="mailto:info@gemm.me">
                    info@gemm.me
                  </a>
                </dd>
              </div>
              <div className="cinfo__row">
                <dt>
                  Our location
                </dt>
                <dd>
                  500 Capitol Mall
                  <br />
                  Suite 2350
                  <br />
                  Sacramento, CA
                  <br />
                  <a className="link" href={"https://www.google.com/maps/search/?api=1&query=500+Capitol+Mall+Suite+2350+Sacramento+CA"} target="_blank" rel="noopener">
                    {"Get directions "}
                    <span aria-hidden="true">
                      →
                    </span>
                  </a>
                </dd>
              </div>
              <div className="cinfo__row">
                <dt>
                  Hours
                </dt>
                <dd>
                  Open: Mon to Fri, 9 am to 5 pm
                  <br />
                  <span className="cinfo__dim">
                    Closed: Sat, Sun and public holidays
                  </span>
                </dd>
              </div>
              <div className="cinfo__row">
                <dt>
                  Social profiles
                </dt>
                <dd>
                  <ul className="foot__social contact__social" aria-label="Social media">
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
                </dd>
              </div>
            </dl>
          </div>
          <div className="cform" id="contactCard">
            <form id="contactForm" noValidate>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="firstName">
                    {"First name "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="firstName" name="firstName" type="text" required aria-required="true" autoComplete="given-name" aria-describedby="firstNameErr" />
                  <p className="field__err" id="firstNameErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="lastName">
                    {"Last name "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="lastName" name="lastName" type="text" required aria-required="true" autoComplete="family-name" aria-describedby="lastNameErr" />
                  <p className="field__err" id="lastNameErr" aria-live="polite"></p>
                </div>
              </div>
              <div className="field">
                <label htmlFor="contactEmail">
                  {"Email address "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="contactEmail" name="contactEmail" type="email" required aria-required="true" autoComplete="email" aria-describedby="contactEmailErr" />
                <p className="field__err" id="contactEmailErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="company">
                  {"Company name "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="company" name="company" type="text" required aria-required="true" autoComplete="organization" aria-describedby="companyErr" />
                <p className="field__err" id="companyErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="investment">
                  Investment need ($)
                </label>
                <div className="money">
                  <span aria-hidden="true">
                    $
                  </span>
                  <input id="investment" name="investment" type="text" inputMode="decimal" placeholder="250,000" aria-describedby="investmentErr" />
                </div>
                <p className="field__err" id="investmentErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="note">
                  Your message
                </label>
                <textarea id="note" name="note" rows="6" aria-describedby="noteErr" />
                <p className="field__err" id="noteErr" aria-live="polite"></p>
              </div>
              <button className="btn btn--gold cform__submit" type="submit">
                Send message
              </button>
              <p className="cform__hint">
                Fields marked * are required.
              </p>
            </form>
            <div className="cform__ok" id="contactOk" role="status" tabIndex="-1" hidden>
              <h3 className="cform__ok-t">
                {"Thanks, "}
                <span id="okName"></span>
                .
              </h3>
              <p>
                We’ve noted your message and will be in touch soon.
              </p>
              <button className="btn btn--ghost" type="button" id="contactAgain">
                Send another message
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
