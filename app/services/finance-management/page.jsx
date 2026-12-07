import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Finance management | GEMM" },
  description: "Our team of experts collaborates closely with businesses to develop tailored strategies that address their unique financial needs and goals. From financial planning and budgeting to risk management and investment analysis, we provide guidance and support throughout the entire financial management process.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/services/hero-finance-management.jpg" width={2000} height={1000} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Finance management
          </h1>
          <p className="phero__lead">
            Our team of experts collaborates closely with businesses to develop tailored strategies that address their unique financial needs and goals. From financial planning and budgeting to risk management and investment analysis, we provide guidance and support throughout the entire financial management process.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="overview" aria-labelledby="svcTitle">
        <div className="sec__inner svc-body__grid">
          <aside className="svc-side">
            <nav aria-label="Our services">
              <h2 className="svc-side__h">
                Our services
              </h2>
              <ul>
                <li>
                  <Link href="/services/management-consulting/" prefetch={false}>
                    Management consulting
                  </Link>
                </li>
                <li>
                  <Link href="/services/business-consulting/" prefetch={false}>
                    Business consulting
                  </Link>
                </li>
                <li>
                  <Link href="/services/management-analysis/" prefetch={false}>
                    Management analysis and evaluation
                  </Link>
                </li>
                <li>
                  <Link href="/services/private-equity/" prefetch={false}>
                    Private equity
                  </Link>
                </li>
                <li>
                  <Link href="/services/private-placement/" prefetch={false}>
                    Private placement
                  </Link>
                </li>
                <li>
                  <Link href="/services/finance-management/" aria-current="page" prefetch={false}>
                    Finance management
                  </Link>
                </li>
                <li>
                  <Link href="/services/emerging-market-managers/" prefetch={false}>
                    Global Emerging Market Managers
                  </Link>
                </li>
                <li>
                  <Link href="/services/us-eu-trading/" prefetch={false}>
                    US and EU trading
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
          <div className="svc-main">
            <h2 className="sec__title" id="svcTitle">
              Tailored finance management services for SMBs
            </h2>
            <p className="svc-lead">
              GEMM’s Finance Management services are tailored to assist SMBs in effectively managing their finances. We recognize that finances can overwhelm business owners lacking expertise or resources. Our experienced finance professionals will collaborate with you to develop a personalized finance management plan, including financial planning, budgeting, forecasting, cash flow management, and financial reporting.
            </p>
            <div className="svc-subs">
              <div className="svc-sub">
                <h3>
                  Financial planning services
                </h3>
                <p>
                  Our financial planning services provide a roadmap for achieving your business goals. We analyze your current financial situation, identify areas for improvement, and work with you to develop a comprehensive plan that includes short-term and long-term goals and strategies for achieving them.
                </p>
              </div>
              <div className="svc-sub">
                <h3>
                  Budgeting and forecasting services
                </h3>
                <p>
                  Our budgeting and forecasting services help you manage your finances effectively by creating realistic budgets and forecasts aligned with your business objectives. We also identify potential risks and opportunities and develop contingency plans to mitigate issues. Our cash flow management services optimize your cash flow by monitoring inflows and outflows, improving efficiency, and developing strategies for working capital management.
                </p>
              </div>
              <div className="svc-sub">
                <h3>
                  Financial reporting services
                </h3>
                <p>
                  Our financial reporting services provide timely and accurate information to make informed business decisions. We prepare regular reports that offer insights into your business performance, including profitability, liquidity, and solvency. At GEMM, our commitment to helping SMBs achieve their financial goals is reflected in our high-quality finance management services tailored to their needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="start" aria-labelledby="closeTitle">
        <div className="sec__inner svc-close__grid">
          <div>
            <h2 className="sec__title" id="closeTitle">
              Enabling global innovation
            </h2>
            <p className="svc-close__text">
              At GEMM, we connect global entrepreneurs, investors, and organizations with the business resources they need to bring innovation to market.
            </p>
            <Link className="btn btn--gold" href="/plans/" prefetch={false}>
              Get started today
            </Link>
          </div>
          <div className="svc-close__media">
            <Image src="/img/services/card-finance-management.jpg" width={900} height={600} alt="" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="sec sec--cream" id="other" aria-labelledby="otherTitle">
        <div className="sec__inner">
          <div className="svc-other__head">
            <h2 className="sec__title" id="otherTitle">
              Other services we offer
            </h2>
            <Link className="btn btn--ghost" href="/services/" prefetch={false}>
              View all services
            </Link>
          </div>
          <div className="svc-other__grid">
            <article className="post post--svc" data-group="capital">
              <Link className="post__media" href="/services/private-equity/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-private-equity.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Capital
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/private-equity/" prefetch={false}>
                  Private equity
                </Link>
              </h3>
              <p className="post__text">
                We offer strategic investment solutions to businesses seeking growth and expansion. Our experienced team works closely with clients to structure investment packages that align with their unique needs, growth potential, and financial requirements.
              </p>
              <Link className="link" href="/services/private-equity/" aria-label="Learn more about Private equity" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-group="capital">
              <Link className="post__media" href="/services/private-placement/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-private-placement.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Capital
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/private-placement/" prefetch={false}>
                  Private placement
                </Link>
              </h3>
              <p className="post__text">
                We help businesses seeking capital outside of public markets find strategic funding solutions. Our experienced team specializes in facilitating private placements, working closely with businesses to structure and execute successful offerings.
              </p>
              <Link className="link" href="/services/private-placement/" aria-label="Learn more about Private placement" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-group="advisory">
              <Link className="post__media" href="/services/management-consulting/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-management-consulting.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Advisory
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/management-consulting/" prefetch={false}>
                  Management consulting
                </Link>
              </h3>
              <p className="post__text">
                We provide expert guidance and support to organizations across various industries, helping them optimize operations, enhance performance, and drive sustainable growth. Our team of experienced consultants offers tailored solutions to address your unique challenges and opportunities.
              </p>
              <Link className="link" href="/services/management-consulting/" aria-label="Learn more about Management consulting" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--white endorse" aria-label="Parent organization">
        <div className="partners__inner powered">
          <h3 className="powered__title">
            Powered by Daniel, Russell, Charles and Co.
          </h3>
          <p className="powered__text">
            GEMM is proudly backed and endorsed by our parent organization, Daniel, Russell, Charles Co. They stand as a foremost provider of business consulting and planning solutions, focusing on finance and pioneering entrepreneurial strategies.
          </p>
        </div>
      </section>
      <section className="cta" id="join" aria-labelledby="ctaTitle">
        <div className="cta__inner">
          <div className="cta__media">
            <Image src="/img/cta-hands.jpg" width={581} height={872} alt="Colleagues joining hands over a table of documents" loading="lazy" />
          </div>
          <div className="cta__text">
            <h2 className="cta__title" id="ctaTitle">
              Let’s build something great together
            </h2>
            <p className="cta__lead">
              Join the GEMM community and connect with entrepreneurs, innovators, and investors worldwide. Collaborate, grow your network, and discover new opportunities for business success and innovation.
            </p>
            <div className="cta__actions">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Join free
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/contact/" prefetch={false}>
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
