import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Blog | GEMM" },
  description: "Great business resources from industry leaders: guides on startup funding, business planning, networking, management consulting and global trade.",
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
            Blog
          </h1>
          <p className="phero__lead">
            Great business resources from industry leaders: practical guides on funding, planning, networking and growing across borders.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="latest" aria-labelledby="latestTitle">
        <div className="sec__inner">
          <h2 className="sr" id="latestTitle">
            Latest article
          </h2>
          <article className="feat">
            <Link className="feat__media" href="/blog/how-can-a-startup-webinar-platform-help-founders-connect-learn-and-grow/" tabIndex="-1" aria-hidden="true" prefetch={false}>
              <Image src="/img/blog/how-can-a-startup-webinar-platform-help-founders-connect-learn-and-grow.jpg" width={1600} height={1067} alt="" loading="eager" />
            </Link>
            <div className="feat__body">
              <div className="feat__chips">
                <span className="chip">
                  Business
                </span>
                <span className="feat__new">
                  Latest
                </span>
              </div>
              <h3 className="feat__title">
                <Link href="/blog/how-can-a-startup-webinar-platform-help-founders-connect-learn-and-grow/" prefetch={false}>
                  How can a startup webinar platform help founders connect, learn, and grow?
                </Link>
              </h3>
              <p className="feat__meta">
                December 2, 2026 · 8 min read
              </p>
              <p className="feat__text">
                Whether you are launching a new business, exploring investment opportunities, developing a product, or expanding your professional network, participating in…
              </p>
              <Link className="btn btn--gold" href="/blog/how-can-a-startup-webinar-platform-help-founders-connect-learn-and-grow/" prefetch={false}>
                Read article
              </Link>
            </div>
          </article>
        </div>
      </section>
      <section className="sec sec--white" id="articles" aria-labelledby="allTitle">
        <div className="sec__inner">
          <div className="blog__head">
            <h2 className="blog__title" id="allTitle">
              All articles
            </h2>
          </div>
          <div className="filters" id="blogFilters" role="group" aria-label="Filter articles">
            <button className="filt" type="button" data-filter="all" aria-pressed="true">
              All
            </button>
            <button className="filt" type="button" data-filter="Business" aria-pressed="false">
              Business
            </button>
            <button className="filt" type="button" data-filter="Operating capital" aria-pressed="false">
              Operating capital
            </button>
          </div>
          <div className="blog__grid">
            <article className="post post--svc" data-cat="Business">
              <Link className="post__media" href="/blog/how-can-entrepreneur-networking-in-the-usa-help-business-owners-build-stronger-connections/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-can-entrepreneur-networking-in-the-usa-help-business-owners-build-stronger-connections.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/how-can-entrepreneur-networking-in-the-usa-help-business-owners-build-stronger-connections/" prefetch={false}>
                  How can entrepreneur networking in the USA help business owners build stronger connections?
                </Link>
              </h3>
              <p className="post__meta">
                November 26, 2026 · 8 min read
              </p>
              <Link className="link" href="/blog/how-can-entrepreneur-networking-in-the-usa-help-business-owners-build-stronger-connections/" aria-label="Read article: How can entrepreneur networking in the USA help business owners build stronger connections?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/how-can-startup-funding-platform-find-the-right-investors/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-can-startup-funding-platform-find-the-right-investors.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/how-can-startup-funding-platform-find-the-right-investors/" prefetch={false}>
                  How can a startup funding platform find the right investors?
                </Link>
              </h3>
              <p className="post__meta">
                November 18, 2026 · 6 min read
              </p>
              <Link className="link" href="/blog/how-can-startup-funding-platform-find-the-right-investors/" aria-label="Read article: How can a startup funding platform find the right investors?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="Business">
              <Link className="post__media" href="/blog/how-can-a-business-plan-membership-help-entrepreneurs-grow-their-businesses/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-can-a-business-plan-membership-help-entrepreneurs-grow-their-businesses.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/how-can-a-business-plan-membership-help-entrepreneurs-grow-their-businesses/" prefetch={false}>
                  How can a business plan membership help entrepreneurs grow their businesses?
                </Link>
              </h3>
              <p className="post__meta">
                October 14, 2026 · 9 min read
              </p>
              <Link className="link" href="/blog/how-can-a-business-plan-membership-help-entrepreneurs-grow-their-businesses/" aria-label="Read article: How can a business plan membership help entrepreneurs grow their businesses?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-find-the-right-growth-opportunities/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-can-a-startup-funding-platform-help-entrepreneurs-find-the-right-growth-opportunities.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-find-the-right-growth-opportunities/" prefetch={false}>
                  How can a startup funding platform help entrepreneurs find the right growth opportunities?
                </Link>
              </h3>
              <p className="post__meta">
                September 16, 2026 · 6 min read
              </p>
              <Link className="link" href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-find-the-right-growth-opportunities/" aria-label="Read article: How can a startup funding platform help entrepreneurs find the right growth opportunities?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-turn-ideas-into-growing-businesses/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-can-a-startup-funding-platform-help-entrepreneurs-turn-ideas-into-growing-businesses.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-turn-ideas-into-growing-businesses/" prefetch={false}>
                  How can a startup funding platform help entrepreneurs turn ideas into growing businesses?
                </Link>
              </h3>
              <p className="post__meta">
                September 2, 2026 · 6 min read
              </p>
              <Link className="link" href="/blog/how-can-a-startup-funding-platform-help-entrepreneurs-turn-ideas-into-growing-businesses/" aria-label="Read article: How can a startup funding platform help entrepreneurs turn ideas into growing businesses?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/can-a-free-entrepreneur-membership-give-your-startup-the-support-it-needs/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/can-a-free-entrepreneur-membership-give-your-startup-the-support-it-needs.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/can-a-free-entrepreneur-membership-give-your-startup-the-support-it-needs/" prefetch={false}>
                  Can a free entrepreneur membership give your startup the support it needs?
                </Link>
              </h3>
              <p className="post__meta">
                August 20, 2026 · 10 min read
              </p>
              <Link className="link" href="/blog/can-a-free-entrepreneur-membership-give-your-startup-the-support-it-needs/" aria-label="Read article: Can a free entrepreneur membership give your startup the support it needs?" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/global-trade-consulting/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/global-trade-consulting.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/global-trade-consulting/" prefetch={false}>
                  How global trade consulting helps businesses enter new markets with confidence
                </Link>
              </h3>
              <p className="post__meta">
                August 13, 2026 · 6 min read
              </p>
              <Link className="link" href="/blog/global-trade-consulting/" aria-label="Read article: How global trade consulting helps businesses enter new markets with confidence" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/why-a-business-plan-membership-helps-entrepreneurs-build-stronger-businesses/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/why-a-business-plan-membership-helps-entrepreneurs-build-stronger-businesses.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/why-a-business-plan-membership-helps-entrepreneurs-build-stronger-businesses/" prefetch={false}>
                  Why a business plan membership helps entrepreneurs build stronger businesses
                </Link>
              </h3>
              <p className="post__meta">
                August 5, 2026 · 5 min read
              </p>
              <Link className="link" href="/blog/why-a-business-plan-membership-helps-entrepreneurs-build-stronger-businesses/" aria-label="Read article: Why a business plan membership helps entrepreneurs build stronger businesses" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="">
              <Link className="post__media" href="/blog/why-management-consulting-startups-are-driving-modern-business-success/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/why-management-consulting-startups-are-driving-modern-business-success.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips"></div>
              <h3 className="post__title">
                <Link href="/blog/why-management-consulting-startups-are-driving-modern-business-success/" prefetch={false}>
                  Why management consulting startups are driving modern business success
                </Link>
              </h3>
              <p className="post__meta">
                July 30, 2026 · 4 min read
              </p>
              <Link className="link" href="/blog/why-management-consulting-startups-are-driving-modern-business-success/" aria-label="Read article: Why management consulting startups are driving modern business success" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="Business">
              <Link className="post__media" href="/blog/top-10-entrepreneurial-cities-in-the-united-states/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/top-10-entrepreneurial-cities-in-the-united-states.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/top-10-entrepreneurial-cities-in-the-united-states/" prefetch={false}>
                  Top 10 entrepreneurial cities in the United States
                </Link>
              </h3>
              <p className="post__meta">
                April 10, 2023 · 9 min read
              </p>
              <Link className="link" href="/blog/top-10-entrepreneurial-cities-in-the-united-states/" aria-label="Read article: Top 10 entrepreneurial cities in the United States" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="Business">
              <Link className="post__media" href="/blog/how-to-utilize-social-media-to-identify-investors/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/how-to-utilize-social-media-to-identify-investors.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/how-to-utilize-social-media-to-identify-investors/" prefetch={false}>
                  How to utilize social media to identify investors
                </Link>
              </h3>
              <p className="post__meta">
                April 5, 2023 · 8 min read
              </p>
              <Link className="link" href="/blog/how-to-utilize-social-media-to-identify-investors/" aria-label="Read article: How to utilize social media to identify investors" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc" data-cat="Business | Operating capital">
              <Link className="post__media" href="/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
                <span className="chip">
                  Operating capital
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective/" prefetch={false}>
                  Understanding the differences in entrepreneurship: A US and international perspective
                </Link>
              </h3>
              <p className="post__meta">
                March 10, 2023 · 11 min read
              </p>
              <Link className="link" href="/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective/" aria-label="Read article: Understanding the differences in entrepreneurship: A US and international perspective" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--cream subscribe" id="subscribe" aria-labelledby="subTitle">
        <div className="sec__inner subscribe__inner">
          <h2 className="sec__title" id="subTitle">
            Receive the latest news in your email
          </h2>
          <form className="foot__form subscribe__form" data-subscribe noValidate>
            <label className="sr" htmlFor="subEmail">
              Your email
            </label>
            {" "}
            <input id="subEmail" name="email" type="email" placeholder="Your email" autoComplete="email" required />
            {" "}
            <button className="btn btn--gold" type="submit">
              Subscribe today
            </button>
            <p className="foot__msg" role="status" aria-live="polite"></p>
          </form>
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
