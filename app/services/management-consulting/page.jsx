import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Management consulting | GEMM" },
  description: "We provide expert guidance and support to organizations across various industries, helping them optimize operations, enhance performance, and drive sustainable growth. Our team of experienced consultants offers tailored solutions to address your unique challenges and opportunities.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/services/hero-management-consulting.jpg" width={2000} height={1000} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Management consulting
          </h1>
          <p className="phero__lead">
            We provide expert guidance and support to organizations across various industries, helping them optimize operations, enhance performance, and drive sustainable growth. Our team of experienced consultants offers tailored solutions to address your unique challenges and opportunities.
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
                  <Link href="/services/management-consulting/" aria-current="page" prefetch={false}>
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
                  <Link href="/services/finance-management/" prefetch={false}>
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
              What is management consulting?
            </h2>
            <p className="svc-lead">
              GEMM (Global Emerging Market Manager) empowers businesses to expand into global emerging markets through comprehensive Management Consulting services. Our seasoned professionals conduct extensive research to identify lucrative opportunities in dynamic markets.
            </p>
            <p>
              GEMM (Global Emerging Market Manager) empowers medium-sized businesses to expand into global emerging markets by providing comprehensive Management Consulting services. Our seasoned professionals conduct extensive research and analytics to identify lucrative opportunities in these dynamic markets.
            </p>
            <p>
              We understand the challenges of venturing into new territories. GEMM leverages its expertise to secure private capital and equity for businesses, enabling innovation, equipment acquisition, and operational expansion.
            </p>
            <p>
              With a personalized and strategic approach, we work closely with clients, understanding their goals and growth strategies. Using our industry knowledge and investor network, we develop tailored business plans that showcase success potential in emerging markets.
            </p>
            <p>
              Our dedicated team assists in building compelling investment propositions and connects businesses with aligned private capital providers and equity partners. Our proven track record unlocks the financial resources needed for confident market expansion.
            </p>
            <p>
              Join forces with GEMM and embark on a transformative journey toward sustainable growth and international success.
            </p>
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
            <Image src="/img/services/card-management-consulting.jpg" width={900} height={600} alt="" loading="lazy" />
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
            <article className="post post--svc" data-group="advisory">
              <Link className="post__media" href="/services/business-consulting/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-business-consulting.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Advisory
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/business-consulting/" prefetch={false}>
                  Business consulting
                </Link>
              </h3>
              <p className="post__text">
                Our experienced consultants offer specialized expertise and guidance to businesses of all sizes and industries. We work closely with you to identify opportunities, address challenges, and develop effective strategies to drive your business forward.
              </p>
              <Link className="link" href="/services/business-consulting/" aria-label="Learn more about Business consulting" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-group="advisory">
              <Link className="post__media" href="/services/management-analysis/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-management-analysis.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Advisory
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/management-analysis/" prefetch={false}>
                  Management analysis and evaluation
                </Link>
              </h3>
              <p className="post__text">
                Our Management Analysis and Evaluation service helps businesses effectively assess and enhance their products and services.
              </p>
              <Link className="link" href="/services/management-analysis/" aria-label="Learn more about Management analysis and evaluation" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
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
