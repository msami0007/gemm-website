import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Global Emerging Market Managers | GEMM" },
  description: "Global Emerging Market Managers (GEMM) offers specialized expertise in navigating and capitalizing on emerging markets worldwide. With our deep understanding of these dynamic economies, we provide tailored strategies to drive growth and maximize returns.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/services/hero-emerging-market-managers.jpg" width={2000} height={1000} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Global Emerging Market Managers
          </h1>
          <p className="phero__lead">
            Global Emerging Market Managers (GEMM) offers specialized expertise in navigating and capitalizing on emerging markets worldwide. With our deep understanding of these dynamic economies, we provide tailored strategies to drive growth and maximize returns.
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
                  <Link href="/services/finance-management/" prefetch={false}>
                    Finance management
                  </Link>
                </li>
                <li>
                  <Link href="/services/emerging-market-managers/" aria-current="page" prefetch={false}>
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
              Expand your global presence with Global Emerging Market Manager consulting services
            </h2>
            <p className="svc-lead">
              Our primary mission is to enhance the economic status of our clients by offering high-quality business consulting, finance, and investment opportunities. We serve businesses, individuals, and governments across regional, national, and global markets, providing comprehensive services to drive growth and prosperity. Through our expertise, we aim to empower our clients to achieve success and thrive in their respective domains.
            </p>
            <h3>
              What are global market strategies?
            </h3>
            <p>
              Global market strategies are methods for small and medium-sized companies to launch new or expand existing business ventures and partnerships in foreign countries.
            </p>
            <p>
              These untapped international markets can create business opportunities and generate new revenue streams for US entrepreneurs to market their products.
            </p>
            <ul className="checks">
              <li>
                <span>
                  <strong>
                    Exporting:
                  </strong>
                  {" Selling products or services directly or indirectly to customers in foreign markets."}
                </span>
              </li>
              <li>
                <span>
                  <strong>
                    Licensing:
                  </strong>
                  {" Granting a foreign entity the right to use the intellectual property of the SME in exchange for a fee or royalty."}
                </span>
              </li>
              <li>
                <span>
                  <strong>
                    Franchising:
                  </strong>
                  {" Allowing a foreign entity to operate under the SME’s brand name and business model in exchange for a fee or royalty."}
                </span>
              </li>
              <li>
                <span>
                  <strong>
                    Joint venture:
                  </strong>
                  {" Forming a partnership with a foreign entity to share ownership, control, and profits of a new or existing business venture in a foreign market."}
                </span>
              </li>
              <li>
                <span>
                  <strong>
                    Foreign direct investment:
                  </strong>
                  {" Establishing a wholly owned subsidiary or acquiring an existing business in a foreign market."}
                </span>
              </li>
            </ul>
            <h3>
              Why consult with Global Emerging Market Manager?
            </h3>
            <p>
              GEMM conducts research and analytics to identify global emerging markets. Our goal is to secure private capital and equity for medium-sized businesses looking to expand into new markets. We provide funding for innovation, equipment, and operational expenses, empowering businesses to drive growth and seize opportunities.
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
            <Image src="/img/services/card-emerging-market-managers.jpg" width={900} height={600} alt="" loading="lazy" />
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
            <article className="post post--svc" data-group="trade">
              <Link className="post__media" href="/services/us-eu-trading/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-us-eu-trading.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Global trade
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/us-eu-trading/" prefetch={false}>
                  US and EU trading
                </Link>
              </h3>
              <p className="post__text">
                Our services include market research, competitor analysis, product positioning, pricing strategies, and supply chain optimization, all geared towards gaining a competitive edge in the US and EU markets.
              </p>
              <Link className="link" href="/services/us-eu-trading/" aria-label="Learn more about US and EU trading" prefetch={false}>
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
