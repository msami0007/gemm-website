import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Private equity application | GEMM" },
  description: "Apply for private equity support through GEMM.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-3.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Private equity application
          </h1>
          <p className="phero__lead">
            Present your business to GEMM’s network of private equity partners.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="apply" aria-labelledby="appTitle">
        <div className="sec__inner auth">
          <div className="cform auth__card auth__card--wide">
            <h2 className="auth__t" id="appTitle">
              Apply for private equity
            </h2>
            <p className="auth__intro">
              Tell us about your company and the capital you are looking for. Our team reviews every submission.
            </p>
            <form id="appForm" noValidate>
              <h3 className="form__group">
                Contact
              </h3>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="firstName">
                    {"First name "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="firstName" name="firstName" type="text" required autoComplete="given-name" aria-describedby="firstNameErr" />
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
                  <input id="lastName" name="lastName" type="text" required autoComplete="family-name" aria-describedby="lastNameErr" />
                  <p className="field__err" id="lastNameErr" aria-live="polite"></p>
                </div>
              </div>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="email">
                    {"Email address "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="email" name="email" type="email" required autoComplete="email" aria-describedby="emailErr" />
                  <p className="field__err" id="emailErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="phone">
                    {"Phone number "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="phone" name="phone" type="tel" required autoComplete="tel" aria-describedby="phoneErr" />
                  <p className="field__err" id="phoneErr" aria-live="polite"></p>
                </div>
              </div>
              <h3 className="form__group">
                Your company
              </h3>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="company">
                    {"Company name "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="company" name="company" type="text" required autoComplete="organization" aria-describedby="companyErr" />
                  <p className="field__err" id="companyErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="website">
                    Website
                  </label>
                  {" "}
                  <input id="website" name="website" type="url" placeholder="https://" aria-describedby="websiteErr" />
                  <p className="field__err" id="websiteErr" aria-live="polite"></p>
                </div>
              </div>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="sector">
                    {"Industry "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <select id="sector" name="sector" required aria-describedby="sectorErr">
                    <option value="">
                      Select
                    </option>
                    <option value="Technology">
                      Technology
                    </option>
                    <option value="Healthcare">
                      Healthcare
                    </option>
                    <option value="Renewable energy">
                      Renewable energy
                    </option>
                    <option value="E-commerce">
                      E-commerce
                    </option>
                    <option value="Manufacturing">
                      Manufacturing
                    </option>
                    <option value="Financial services">
                      Financial services
                    </option>
                    <option value="Agriculture">
                      Agriculture
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                  <p className="field__err" id="sectorErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="stage">
                    {"Business stage "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <select id="stage" name="stage" required aria-describedby="stageErr">
                    <option value="">
                      Select
                    </option>
                    <option value="Idea">
                      Idea
                    </option>
                    <option value="Early revenue">
                      Early revenue
                    </option>
                    <option value="Growing">
                      Growing
                    </option>
                    <option value="Established">
                      Established
                    </option>
                  </select>
                  <p className="field__err" id="stageErr" aria-live="polite"></p>
                </div>
              </div>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="revenue">
                    {"Annual revenue "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <select id="revenue" name="revenue" required aria-describedby="revenueErr">
                    <option value="">
                      Select
                    </option>
                    <option value="Pre-revenue">
                      Pre-revenue
                    </option>
                    <option value="Under $250,000">
                      Under $250,000
                    </option>
                    <option value="$250,000 to $1 million">
                      $250,000 to $1 million
                    </option>
                    <option value="$1 million to $5 million">
                      $1 million to $5 million
                    </option>
                    <option value="Over $5 million">
                      Over $5 million
                    </option>
                  </select>
                  <p className="field__err" id="revenueErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="country">
                    {"Country "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <select id="country" name="country" required aria-describedby="countryErr">
                    <option value="">
                      Select
                    </option>
                    <option value="United States">
                      United States
                    </option>
                    <option value="Canada">
                      Canada
                    </option>
                    <option value="United Kingdom">
                      United Kingdom
                    </option>
                    <option value="India">
                      India
                    </option>
                    <option value="Nigeria">
                      Nigeria
                    </option>
                    <option value="Kenya">
                      Kenya
                    </option>
                    <option value="South Africa">
                      South Africa
                    </option>
                    <option value="Brazil">
                      Brazil
                    </option>
                    <option value="Mexico">
                      Mexico
                    </option>
                    <option value="United Arab Emirates">
                      United Arab Emirates
                    </option>
                    <option value="Singapore">
                      Singapore
                    </option>
                    <option value="Other">
                      Other
                    </option>
                  </select>
                  <p className="field__err" id="countryErr" aria-live="polite"></p>
                </div>
              </div>
              <h3 className="form__group">
                The opportunity
              </h3>
              <div className="field">
                <label htmlFor="amount">
                  {"Funding sought ($) "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="amount" name="amount" type="text" required inputMode="decimal" placeholder="500,000" aria-describedby="amountErr" />
                <p className="field__err" id="amountErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="use">
                  {"How will you use the funds? "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea id="use" name="use" rows="4" required aria-describedby="useErr" />
                <p className="field__err" id="useErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="summary">
                  {"Business summary "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea id="summary" name="summary" rows="6" required aria-describedby="summaryErr" />
                <p className="field__err" id="summaryErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="deck">
                  Pitch deck (optional)
                </label>
                <input id="deck" name="deck" type="file" accept=".pdf,.ppt,.pptx" />
                <p className="field__err" id="deckErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label className="check">
                  <input id="consent" name="consent" type="checkbox" required aria-describedby="consentErr" />
                  {" "}
                  <span>
                    {"I have read the "}
                    <a className="link" href="https://gemm.me/wp-content/uploads/2023/05/GEMM.pdf-NDA51523.pdf" rel="noopener">
                      NDA
                    </a>
                    {" and agree to the "}
                    <Link className="link" href="/privacy-policy/" prefetch={false}>
                      Privacy policy
                    </Link>
                    .
                  </span>
                </label>
                <p className="field__err" id="consentErr" aria-live="polite"></p>
              </div>
              <button className="btn btn--gold cform__submit" type="submit">
                Submit application
              </button>
              <p className="cform__hint">
                Fields marked * are required.
              </p>
            </form>
            <div className="cform__ok" id="appOk" role="status" tabIndex="-1" hidden>
              <h3 className="cform__ok-t">
                {"Thanks, "}
                <span id="okName"></span>
                .
              </h3>
              <p>
                We’ve received your submission and will review it shortly.
              </p>
              <Link className="btn btn--ghost" href="/" prefetch={false}>
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
