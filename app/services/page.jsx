import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Our services | GEMM" },
  description: "Business consulting, private equity, private placement, finance management and global trade support from Global Emerging Market Manager.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-3.jpg" width={2000} height={1000} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Our services
          </h1>
          <p className="phero__lead">
            A positive platform for innovation. At GEMM, we connect global entrepreneurs, investors, and organizations with the business resources they need to bring innovation to market.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="all" aria-labelledby="allTitle">
        <div className="sec__inner">
          <h2 className="sec__title" id="allTitle">
            Let’s work together
          </h2>
          <div className="filters" id="svcFilters" role="group" aria-label="Filter services">
            <button className="filt" type="button" data-filter="all" aria-pressed="true">
              All
            </button>
            {" "}
            <button className="filt" type="button" data-filter="advisory" aria-pressed="false">
              Advisory
            </button>
            {" "}
            <button className="filt" type="button" data-filter="capital" aria-pressed="false">
              Capital
            </button>
            {" "}
            <button className="filt" type="button" data-filter="trade" aria-pressed="false">
              Global trade
            </button>
          </div>
          <div className="svcgrid">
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
            <article className="post post--svc" data-group="capital">
              <Link className="post__media" href="/services/finance-management/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-finance-management.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Capital
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/finance-management/" prefetch={false}>
                  Finance management
                </Link>
              </h3>
              <p className="post__text">
                Our team of experts collaborates closely with businesses to develop tailored strategies that address their unique financial needs and goals. From financial planning and budgeting to risk management and investment analysis, we provide guidance and support throughout the entire financial management process.
              </p>
              <Link className="link" href="/services/finance-management/" aria-label="Learn more about Finance management" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-group="trade">
              <Link className="post__media" href="/services/emerging-market-managers/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-emerging-market-managers.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Global trade
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/services/emerging-market-managers/" prefetch={false}>
                  Global Emerging Market Managers
                </Link>
              </h3>
              <p className="post__text">
                Global Emerging Market Managers (GEMM) offers specialized expertise in navigating and capitalizing on emerging markets worldwide. With our deep understanding of these dynamic economies, we provide tailored strategies to drive growth and maximize returns.
              </p>
              <Link className="link" href="/services/emerging-market-managers/" aria-label="Learn more about Global Emerging Market Managers" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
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
          </div>
        </div>
      </section>
      <section className="sec sec--white app" id="app" aria-labelledby="appTitle">
        <div className="sec__inner">
          <div className="app__panel">
            <div>
              <h2 className="app__title" id="appTitle">
                The GEMM app
              </h2>
              <p className="app__text">
                Through the GEMM app, Fellows have access to a range of collaboration opportunities, as well as potential investors whose interests and investment goals align with their purpose, skills, and experience.
              </p>
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Get started today
              </Link>
            </div>
            <div className="app__side">
              <div className="app__pt">
                <h3>
                  Collaboration opportunities
                </h3>
                <p>
                  Work with other Fellows across the globe on ideas that matter.
                </p>
              </div>
              <div className="app__pt">
                <h3>
                  Aligned investors
                </h3>
                <p>
                  Meet potential investors whose goals match your purpose, skills, and experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--cream xp" id="experience" aria-labelledby="xpTitle">
        <div className="sec__inner xp__grid">
          <div>
            <h2 className="sec__title" id="xpTitle">
              50 years of business and financial experience
            </h2>
            <p className="xp__words">
              <span>
                Passion
              </span>
              <span>
                Opportunity
              </span>
              <span>
                Expertise
              </span>
            </p>
            <Link className="btn btn--gold" href="/plans/" prefetch={false}>
              Get started today
            </Link>
          </div>
          <div className="xp__list">
            <ul className="checks">
              <li>
                Expertise in corporate investing and entrepreneurship
              </li>
              <li>
                Proven track record of successful projects and ventures
              </li>
              <li>
                In-depth knowledge of global markets and trends
              </li>
              <li>
                Extensive network of industry professionals and experts
              </li>
              <li>
                Strategic insights and guidance for investors and entrepreneurs
              </li>
              <li>
                Access to exclusive resources, content, and events
              </li>
              <li>
                Commitment to empowering the next generation of innovators
              </li>
              <li>
                Trusted and reliable partner for business and financial growth
              </li>
            </ul>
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
