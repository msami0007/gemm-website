import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "KYC | GEMM" },
  description: "How GEMM verifies members and partners with know your customer checks.",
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
            Know your customer (KYC)
          </h1>
          <p className="phero__lead">
            How GEMM verifies who we work with, to keep every member and partner safe.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="why" aria-labelledby="whyTitle">
        <div className="sec__inner ioy-intro">
          <div>
            <h2 className="sec__title" id="whyTitle">
              Why we verify
            </h2>
            <p className="who__big">
              Know your customer checks protect our community by confirming that people and businesses are who they say they are.
            </p>
          </div>
          <div>
            <p className="ioy-p">
              {"As a global platform connecting entrepreneurs and investors, GEMM follows standard due diligence practice. This helps us prevent fraud, meet anti-money laundering rules and build trust between members. The details you share are handled under our "}
              <Link className="link" href="/privacy-policy/" prefetch={false}>
                Privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="documents" aria-labelledby="docTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="docTitle">
              What we usually ask for
            </h2>
            <p className="ten__lead">
              Requirements depend on your plan and the services you use. We will tell you exactly what applies to you.
            </p>
          </div>
          <ul className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Identity verification
              </h3>
              <p>
                A government-issued photo ID for each individual involved, so we can confirm who we are working with.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Proof of address
              </h3>
              <p>
                A recent utility bill, bank statement or similar document showing your current address.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Business registration
              </h3>
              <p>
                Incorporation papers or a registration certificate showing your company name, number and country.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                04
              </span>
              <h3 className="ten__t">
                Beneficial ownership
              </h3>
              <p>
                The names of the people who ultimately own or control the business.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                05
              </span>
              <h3 className="ten__t">
                Source of funds
              </h3>
              <p>
                A short explanation, with supporting documents, of where investment or payment funds come from.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                06
              </span>
              <h3 className="ten__t">
                Purpose of relationship
              </h3>
              <p>
                What you want to achieve with GEMM, so we can match you with the right services and partners.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--cream" id="process" aria-labelledby="procTitle">
        <div className="sec__inner com">
          <div className="com__head">
            <h2 className="sec__title" id="procTitle">
              How it works
            </h2>
            <p className="com__lead">
              A simple three-step process, handled by your GEMM contact.
            </p>
          </div>
          <ul className="com__list">
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                01
              </span>
              <div>
                <h3 className="ben__t">
                  Share your details
                </h3>
                <p className="ben__p">
                  Send the documents securely through your GEMM contact.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                02
              </span>
              <div>
                <h3 className="ben__t">
                  We review
                </h3>
                <p className="ben__p">
                  Our team checks your information against standard due diligence requirements.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                03
              </span>
              <div>
                <h3 className="ben__t">
                  You are cleared
                </h3>
                <p className="ben__p">
                  Once verified, we can move ahead with your plan, application or transaction.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--white" id="kycHelp" aria-labelledby="helpTitle">
        <div className="sec__inner ioy-intro">
          <div>
            <h2 className="sec__title" id="helpTitle">
              Questions about verification?
            </h2>
          </div>
          <div>
            <p className="ioy-p">
              Our team is happy to explain what is needed for your situation.
            </p>
            <div className="ioy-actions">
              <Link className="btn btn--gold" href="/contact/" prefetch={false}>
                Contact us
              </Link>
              <Link className="btn btn--ghost" href="/application/" prefetch={false}>
                Apply for membership
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
