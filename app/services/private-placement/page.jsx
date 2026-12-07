import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Private placement | GEMM" },
  description: "We help businesses seeking capital outside of public markets find strategic funding solutions. Our experienced team specializes in facilitating private placements, working closely with businesses to structure and execute successful offerings.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/services/hero-private-placement.jpg" width={2000} height={1000} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Private placement
          </h1>
          <p className="phero__lead">
            We help businesses seeking capital outside of public markets find strategic funding solutions. Our experienced team specializes in facilitating private placements, working closely with businesses to structure and execute successful offerings.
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
                  <Link href="/services/private-placement/" aria-current="page" prefetch={false}>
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
              Secure your business’s future with GEMM’s private placement services
            </h2>
            <p className="svc-lead">
              At Global Emerging Market Manager (GEMM), we understand that small businesses often face unique challenges when it comes to securing funding for growth and expansion. That’s why we offer a comprehensive range of Private Placement Services, providing alternative financing options to fuel your business’s success. Our platform acts as a bridge, connecting small businesses with a diverse network of private investors actively seeking opportunities in emerging sectors.
            </p>
            <p>
              Our private placement offerings are tailored to your specific goals and circumstances, ranging from $1 million to $10 million. Unlike traditional lenders or venture capitalists, we do not impose rigid criteria or excessive control over your business. We believe in your vision and potential and want to partner with you to achieve it.
            </p>
            <ul className="checks">
              <li>
                Connects entrepreneurs with investors interested in supporting social and environmental impact projects.
              </li>
              <li>
                Provides access to a network of mentors, experts, and peers who can offer guidance and feedback.
              </li>
              <li>
                Helps small businesses navigate the legal and regulatory challenges of operating in different markets.
              </li>
              <li>
                Monitors and evaluates the performance and impact of the funded projects.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="start" aria-labelledby="closeTitle">
        <div className="sec__inner svc-close__grid">
          <div>
            <h2 className="sec__title" id="closeTitle">
              Our consultation is always in sync with your strategy
            </h2>
            <p className="svc-close__text">
              At GEMM, we understand that every client has a unique vision and goal. We tailor our consulting services to meet your needs and expectations. Whether you need advice on marketing, finance, operations, or any other aspect of your business, we are here to help you succeed. Our consultation is always in sync with your strategy.
            </p>
            <Link className="btn btn--gold" href="/plans/" prefetch={false}>
              Get started today
            </Link>
          </div>
          <div className="svc-close__media">
            <Image src="/img/services/card-private-placement.jpg" width={900} height={600} alt="" loading="lazy" />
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
