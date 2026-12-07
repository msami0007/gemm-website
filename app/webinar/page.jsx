import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Webinar | GEMM" },
  description: "Register for the GEMM webinar. Share your name, email and company and we will send you the details.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-4.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Webinar
          </h1>
          <p className="phero__lead">
            Join the GEMM community online and hear from people building and funding businesses worldwide.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="register" aria-labelledby="regTitle">
        <div className="sec__inner contact__grid">
          <div className="contact__info">
            <h2 className="sec__title" id="regTitle">
              Reserve your spot
            </h2>
            <p className="who__big">
              Tell us who you are and we’ll send you the webinar details by email.
            </p>
            <dl className="cinfo">
              <div className="cinfo__row">
                <dt>
                  Questions
                </dt>
                <dd>
                  <a href="mailto:info@gemm.me">
                    info@gemm.me
                  </a>
                </dd>
              </div>
              <div className="cinfo__row">
                <dt>
                  Keep reading
                </dt>
                <dd>
                  <Link href="/blog/" prefetch={false}>
                    Blog
                  </Link>
                  {" · "}
                  <Link href="/forum/" prefetch={false}>
                    Forum
                  </Link>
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
              <button className="btn btn--gold cform__submit" type="submit">
                Register for the webinar
              </button>
              <p className="cform__hint">
                Fields marked * are required.
              </p>
            </form>
            <div className="cform__ok" id="contactOk" role="status" tabIndex="-1" hidden>
              <h3 className="cform__ok-t">
                {"You’re registered, "}
                <span id="okName"></span>
                .
              </h3>
              <p>
                We’ll email you the webinar details soon.
              </p>
              <button className="btn btn--ghost" type="button" id="contactAgain">
                Register someone else
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
