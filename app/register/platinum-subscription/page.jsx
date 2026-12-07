import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Platinum Subscription sign up | GEMM" },
  description: "Sign up for the GEMM Platinum Subscription plan.",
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
            Platinum Subscription sign up
          </h1>
          <p className="phero__lead">
            Create your account to join GEMM with the Platinum Subscription plan.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="signup" aria-labelledby="regTitle">
        <div className="sec__inner reg">
          <div className="cform">
            <h2 className="auth__t" id="regTitle">
              Your details
            </h2>
            <form id="regForm" noValidate data-paid="1">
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
                <label htmlFor="phone">
                  {"Phone number "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="phone" name="phone" type="tel" required aria-required="true" autoComplete="tel" aria-describedby="phoneErr" />
                <p className="field__err" id="phoneErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="email">
                  {"Email address "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="email" name="email" type="email" required aria-required="true" autoComplete="email" aria-describedby="emailErr" />
                <p className="field__err" id="emailErr" aria-live="polite"></p>
              </div>
              <div className="cform__two">
                <div className="field">
                  <label htmlFor="password">
                    {"Password "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="password" name="password" type="password" required aria-required="true" autoComplete="new-password" minLength="8" aria-describedby="passwordErr" />
                  <p className="field__err" id="passwordErr" aria-live="polite"></p>
                </div>
                <div className="field">
                  <label htmlFor="passwordConfirm">
                    {"Confirm password "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="passwordConfirm" name="passwordConfirm" type="password" required aria-required="true" autoComplete="new-password" aria-describedby="passwordConfirmErr" />
                  <p className="field__err" id="passwordConfirmErr" aria-live="polite"></p>
                </div>
              </div>
              <details className="coupon">
                <summary>
                  Have a coupon?
                </summary>
                <div className="field">
                  <label htmlFor="coupon">
                    Coupon code
                  </label>
                  <input id="coupon" name="coupon" type="text" autoComplete="off" aria-describedby="couponErr" />
                  <p className="field__err" id="couponErr" aria-live="polite"></p>
                </div>
              </details>
              <button className="btn btn--gold cform__submit" type="submit">
                Continue to payment
              </button>
              <p className="cform__hint">
                Fields marked * are required. You will not be charged until the payment step.
              </p>
            </form>
            <div className="cform__ok" id="regOk" role="status" tabIndex="-1" hidden>
              <h3 className="cform__ok-t">
                {"Thanks, "}
                <span id="okName"></span>
                .
              </h3>
              <p>
                Next comes secure card payment. We will email you when your membership is active.
              </p>
              <Link className="btn btn--ghost" href="/plans/" prefetch={false}>
                Back to plans
              </Link>
            </div>
          </div>
          <aside className="sum" aria-label="Plan summary">
            <h2 className="sum__name">
              Platinum Subscription
            </h2>
            <p className="sum__price">
              {"$56 "}
              <span>
                per month
              </span>
            </p>
            <p className="sum__terms">
              12 payments of $56 per month
            </p>
            <ul className="checks">
              <li>
                Comprehensive business consultation for one year
              </li>
              <li>
                Access to proactive private equity with quarterly pitch days
              </li>
              <li>
                Assistance with business acquisition, monetization, and global trade revolving lines
              </li>
              <li>
                Monthly meetings with a management support group
              </li>
              <li>
                Thought leadership access to GEMM community forums, including content uploads (articles, videos, blog and other collaterals)
              </li>
              <li>
                Valid for 12 months
              </li>
              <li>
                A 3-month discount on subscription
              </li>
            </ul>
            <dl className="sum__tot">
              <div>
                <dt>
                  Platinum Subscription initial payment
                </dt>
                <dd>
                  $56.00
                </dd>
              </div>
              <div className="sum__total">
                <dt>
                  Total today
                </dt>
                <dd>
                  $56.00
                </dd>
              </div>
            </dl>
            <Link className="link" href="/plans/#compare" prefetch={false}>
              {"Compare plans "}
              <span aria-hidden="true">
                →
              </span>
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
