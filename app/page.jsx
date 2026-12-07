import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "GEMM | Global Innovation Networking Platform" },
  description: "GEMM connects entrepreneurs, innovators, startups, and investors through a global networking platform.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="hero" id="hero" aria-roledescription="carousel" aria-label="Featured stories">
        <h1 className="sr">
          GEMM, the global innovation networking platform
        </h1>
        <article className="slide is-active" role="group" aria-roledescription="slide" aria-label="1 of 4" data-title="Global innovation networking platform">
          <div className="slide__bg">
            <Image src="/img/hero-bg-1.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
          </div>
          <div className="slide__shade"></div>
          <div className="slide__content">
            <h2 className="slide__title">
              Where entrepreneurs meet capital
            </h2>
            <p className="slide__text">
              GEMM connects entrepreneurs, innovators, startups and investors through one global network built for collaboration, growth and investment.
            </p>
            <div className="slide__cta">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Get started
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/about/" prefetch={false}>
                How it works
              </Link>
            </div>
          </div>
        </article>
        <article className="slide" role="group" aria-roledescription="slide" aria-label="2 of 4" data-title="Connecting global innovators">
          <div className="slide__bg">
            <Image src="/img/hero-bg-2.jpg" width={2200} height={860} alt="" decoding="async" loading="eager" />
          </div>
          <div className="slide__shade"></div>
          <div className="slide__content">
            <h2 className="slide__title">
              One network for founders, investors and academia
            </h2>
            <p className="slide__text">
              Trade ideas in the forum, learn in webinars, and meet the partners who can open your next market.
            </p>
            <div className="slide__cta">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Join the network
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/forum/" prefetch={false}>
                Visit the forum
              </Link>
            </div>
          </div>
        </article>
        <article className="slide" role="group" aria-roledescription="slide" aria-label="3 of 4" data-title="Global marketing strategies">
          <div className="slide__bg">
            <Image src="/img/hero-bg-3.jpg" width={2200} height={860} alt="" decoding="async" loading="eager" />
          </div>
          <div className="slide__shade"></div>
          <div className="slide__content">
            <h2 className="slide__title">
              Reach new US and EU markets with confidence
            </h2>
            <p className="slide__text">
              Market research, positioning and supply-chain support from a team with 50 years of business and finance experience.
            </p>
            <div className="slide__cta">
              <Link className="btn btn--gold" href="/services/us-eu-trading/" prefetch={false}>
                Explore services
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/contact/" prefetch={false}>
                Talk to us
              </Link>
            </div>
          </div>
        </article>
        <article className="slide" role="group" aria-roledescription="slide" aria-label="4 of 4" data-title="Innovator of the Year">
          <div className="slide__bg">
            <Image src="/img/hero-bg-4.jpg" width={2200} height={1100} alt="" decoding="async" loading="eager" />
          </div>
          <div className="slide__shade"></div>
          <div className="slide__content">
            <h2 className="slide__title">
              Empowering the next generation of innovators
            </h2>
            <p className="slide__text">
              Pitch your idea with a short video and an NDA, and win free access to GEMM's premium entrepreneur services.
            </p>
            <div className="slide__cta">
              <Link className="btn btn--gold" href="/innovator-of-the-year/" prefetch={false}>
                Enter the contest
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/plans/" prefetch={false}>
                See plans
              </Link>
            </div>
          </div>
        </article>
        <div className="hero__ui">
          <button className="next" id="heroNextCard" type="button">
            <span className="next__thumb">
              <Image src="/img/hero-bg-2.jpg" alt="" width={208} height={136} loading="eager" />
              <span className="next__arrow" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
            </span>
            {" "}
            <span className="next__meta">
              <small>
                Next
              </small>
              <b id="nextTitle">
                Connecting global innovators
              </b>
            </span>
          </button>
          <div className="hero__controls">
            <p className="hero__count" aria-hidden="true">
              <b id="heroNow">
                01
              </b>
              {" / 04"}
            </p>
            <button className="arrow" id="heroPrev" type="button" aria-label="Previous slide">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
            {" "}
            <button className="arrow" id="heroNext" type="button" aria-label="Next slide">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
          </div>
        </div>
      </section>
      <section className="svc" id="services" aria-labelledby="svcTitle">
        <div className="svc__shell">
          <h2 className="sr" id="svcTitle">
            What GEMM does
          </h2>
          <ul className="pillars">
            <li className="pillar">
              <span className="pillar__ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"></path>
                </svg>
              </span>
              {" Innovation "}
            </li>
            <li className="pillar">
              <span className="pillar__ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c2.2.6 3.5 2.4 3.5 5.2"></path>
                </svg>
              </span>
              {" Collaboration "}
            </li>
            <li className="pillar">
              <span className="pillar__ic">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m3 17 6-6 4 4 8-8M15 7h6v6"></path>
                </svg>
              </span>
              {" Growth "}
            </li>
          </ul>
          <div className="switch" id="svcSwitch" role="tablist" aria-label="Service groups">
            <span className="switch__thumb" aria-hidden="true"></span>
            {" "}
            <button className="switch__tab" role="tab" id="tab-consulting" aria-selected="true" aria-controls="panel-consulting">
              Business consulting
            </button>
            {" "}
            <button className="switch__tab" role="tab" id="tab-support" aria-selected="false" aria-controls="panel-support" tabIndex="-1">
              Client support
            </button>
          </div>
          <div className="svc__card">
            <div className="svc__media">
              <Image className="is-active" src="/img/consulting.jpg" width={582} height={872} loading="lazy" alt="A team reviewing documents around a table" />
              {" "}
              <Image src="/img/support.jpg" width={581} height={872} loading="lazy" alt="Advisors talking with a client in a lobby" />
              {" "}
              <span className="svc__badge" id="svcBadge">
                12 services
              </span>
            </div>
            <div className="svc__body">
              <div className="svc__panel" role="tabpanel" id="panel-consulting" aria-labelledby="tab-consulting">
                <h3 className="svc__title">
                  Business consulting services
                </h3>
                <ul className="svc__list">
                  <li>
                    Budgetary forecasting
                  </li>
                  <li>
                    Management advisory
                  </li>
                  <li>
                    Corporate strategic plan
                  </li>
                  <li>
                    Procedures and controls
                  </li>
                  <li>
                    Business planning
                  </li>
                  <li>
                    Mediation and negotiation
                  </li>
                  <li>
                    Business financial analysis
                  </li>
                  <li>
                    Mergers and acquisitions
                  </li>
                  <li>
                    Performance management
                  </li>
                  <li>
                    Marketing plans
                  </li>
                  <li>
                    Investment planning
                  </li>
                  <li>
                    Technology
                  </li>
                </ul>
                <Link className="btn btn--gold" href="/services/business-consulting/" prefetch={false}>
                  Explore business consulting
                </Link>
              </div>
              <div className="svc__panel" role="tabpanel" id="panel-support" aria-labelledby="tab-support" hidden>
                <h3 className="svc__title">
                  Client support services
                </h3>
                <ul className="svc__list">
                  <li>
                    Company profiles
                  </li>
                  <li>
                    Strategic
                  </li>
                  <li>
                    Consultancy industry
                  </li>
                  <li>
                    Market presentation
                  </li>
                  <li>
                    Pitch book services
                  </li>
                  <li>
                    Credentials
                  </li>
                  <li>
                    Work force rooms
                  </li>
                  <li>
                    Reports information
                  </li>
                  <li>
                    Case studies
                  </li>
                </ul>
                <Link className="btn btn--gold" href="/services/" prefetch={false}>
                  Explore all services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about" id="about" aria-labelledby="aboutTitle">
        <div className="about__shell">
          <div className="about__top">
            <button className="video" id="video" type="button" aria-label="Play video: Small businesses with GEMM" data-id="sIa-hNbTeLQ">
              <Image src="/img/video-poster.jpg" width={1280} height={720} loading="lazy" alt="" />
              {" "}
              <span className="video__play" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M8 5.5v13l11-6.5z"></path>
                </svg>
              </span>
              {" "}
              <span className="video__label">
                Small businesses with GEMM
              </span>
            </button>
            <div className="about__text">
              <h2 className="about__title" id="aboutTitle">
                Why entrepreneurs and investors choose GEMM
              </h2>
              <p className="about__lead">
                GEMM creates a collaborative ecosystem where entrepreneurs, innovators, and investors connect to build meaningful business opportunities worldwide. Through networking, strategic consulting, webinars, and educational resources, GEMM empowers members to grow in today's competitive global marketplace.
              </p>
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Join free
              </Link>
            </div>
          </div>
          <div className="books">
            <article className="book">
              <Image className="book__cover book__cover--l" src="/img/book-global-matrix.png" width={572} height={878} loading="lazy" alt="Cover of The Global Matrix" />
              <div className="book__body">
                <h3 className="book__title">
                  The Global Matrix
                </h3>
                <p className="book__text">
                  Entrepreneurs and intrapreneurs driving innovation through GEMM.
                </p>
                <p className="book__author">
                  Charles R. Daniel, CEP, MDE and Dr. Christopher Towler
                </p>
                <a className="link" href="https://www.amazon.com/Global-Matrix-Entrepreneurs-Intrapreneurs-Innovation/dp/B0B8GB3JVZ" target="_blank" rel="noopener">
                  {"Learn more "}
                  <span aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </article>
            <article className="book">
              <Image className="book__cover book__cover--r" src="/img/book-planning.png" width={313} height={446} loading="lazy" alt="Cover of Business Planning Strategies for Entrepreneurs" />
              <div className="book__body">
                <h3 className="book__title">
                  Business planning strategies for entrepreneurs
                </h3>
                <p className="book__text">
                  Practical strategies for planning, growth, and long-term success in the global marketplace.
                </p>
                <p className="book__author">
                  Charles R. Daniel, CEP, MDE
                </p>
                <a className="link" href="https://www.amazon.com/dp/B07XHNZ8ZM" target="_blank" rel="noopener">
                  {"Learn more "}
                  <span aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="plans" id="plans" aria-labelledby="plansTitle">
        <div className="plans__shell">
          <header className="plans__head">
            <h2 className="plans__title" id="plansTitle">
              Select your membership plan
            </h2>
            <ul className="plans__perks" aria-label="Included in every plan">
              <li>
                A year of business consultation
              </li>
              <li>
                Private equity pitch days
              </li>
              <li>
                Monthly support-group meetings
              </li>
              <li>
                Community forum access
              </li>
            </ul>
          </header>
          <div className="plans__grid">
            <article className="plan">
              <p className="plan__name">
                Entrepreneur partner
              </p>
              <p className="plan__desc">
                For ambitious entrepreneurs growing their brand and network.
              </p>
              <p className="plan__price">
                <span className="plan__amount">
                  Free
                </span>
              </p>
              <p className="plan__note">
                Valid for 12 months
              </p>
              <ul className="plan__list">
                <li>
                  Help with business acquisition, monetization, and global revolving lines
                </li>
              </ul>
              <Link className="btn btn--ghost plan__cta" href="/register/integrated-partner/" prefetch={false}>
                Enroll now
              </Link>
              {" "}
              <Link className="link plan__more" href="/plans/#free" prefetch={false}>
                Learn more
              </Link>
            </article>
            <article className="plan plan--featured">
              <span className="plan__badge">
                Most popular
              </span>
              <p className="plan__name">
                Gold subscription
              </p>
              <p className="plan__desc">
                Connect with venture capital and equity funding to speed up growth.
              </p>
              <p className="plan__price">
                <span className="plan__amount">
                  $
                  <span data-count="37">
                    37
                  </span>
                </span>
                <span className="plan__unit">
                  /month
                </span>
              </p>
              <p className="plan__note">
                Billed monthly for 12 months
                <br />
                <span className="plan__was">
                  <s>
                    $500
                  </s>
                </span>
              </p>
              <p className="plan__plus">
                Everything in Free, plus
              </p>
              <ul className="plan__list">
                <li>
                  Global trade revolving lines
                </li>
                <li>
                  Forum content uploads: articles, videos, blog
                </li>
                <li>
                  A 3-month discount on your subscription
                </li>
              </ul>
              <Link className="btn btn--gold plan__cta" href="/register/gold-subscription/" prefetch={false}>
                Enroll now
              </Link>
              {" "}
              <Link className="link plan__more" href="/plans/#gold" prefetch={false}>
                Learn more
              </Link>
            </article>
            <article className="plan">
              <p className="plan__name">
                Platinum subscription
              </p>
              <p className="plan__desc">
                For established organizations leading their industry.
              </p>
              <p className="plan__price">
                <span className="plan__amount">
                  $
                  <span data-count="56">
                    56
                  </span>
                </span>
                <span className="plan__unit">
                  /month
                </span>
              </p>
              <p className="plan__note">
                Billed monthly for 12 months
                <br />
                <span className="plan__was">
                  <s>
                    $750
                  </s>
                </span>
              </p>
              <p className="plan__plus">
                Everything in Free, plus
              </p>
              <ul className="plan__list">
                <li>
                  Global trade revolving lines
                </li>
                <li>
                  Forum content uploads: articles, blog, and more
                </li>
                <li>
                  A 3-month discount on your subscription
                </li>
              </ul>
              <Link className="btn btn--ghost plan__cta" href="/register/platinum-subscription/" prefetch={false}>
                Enroll now
              </Link>
              {" "}
              <Link className="link plan__more" href="/plans/#platinum" prefetch={false}>
                Learn more
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="stories" id="stories" aria-labelledby="storiesTitle">
        <div className="stories__shell">
          <div className="stories__top">
            <button className="sarrow" id="storiesPrev" type="button" aria-label="Previous stories">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
            {" "}
            <button className="sarrow" id="storiesNext" type="button" aria-label="Next stories">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </button>
          </div>
          <div className="stories__panel">
            <h2 className="stories__title" id="storiesTitle">
              Real-world success stories
            </h2>
            <div className="stories__viewport">
              <ul className="stories__track" id="storiesTrack" tabIndex="0" aria-label="Success stories">
                <li className="story">
                  <span className="story__logo">
                    <Image src="/img/logo-cnu.png" alt="California Northstate University logo" width={602} height={202} loading="eager" />
                  </span>
                  {" "}
                  <svg className="story__quote" viewBox="0 0 32 24" aria-hidden="true">
                    <path d="M0 24V14C0 6 4 1 12 0l1.5 3C9.5 4.5 8 7 8 10h5v14H0zm18 0V14c0-8 4-13 12-14l1.5 3C27.5 4.5 26 7 26 10h5v14H18z"></path>
                  </svg>
                  <p className="story__text">
                    GEMM helped California Northstate University secure an $800 million financing package to support its large-scale construction project. Through strategic financial guidance and business planning support, GEMM played a key role in helping bring the university’s long-term vision to life.
                  </p>
                  <p className="story__name">
                    California Northstate University
                  </p>
                  <p className="story__meta">
                    $800M financing package
                  </p>
                </li>
                <li className="story">
                  <span className="story__logo">
                    <Image src="/img/logo-wygold.png" alt="Wygold LLC logo" width={535} height={400} loading="eager" />
                  </span>
                  {" "}
                  <svg className="story__quote" viewBox="0 0 32 24" aria-hidden="true">
                    <path d="M0 24V14C0 6 4 1 12 0l1.5 3C9.5 4.5 8 7 8 10h5v14H0zm18 0V14c0-8 4-13 12-14l1.5 3C27.5 4.5 26 7 26 10h5v14H18z"></path>
                  </svg>
                  <p className="story__text">
                    GEMM supported Wygold LLC in obtaining a revolving line of credit designed to strengthen its trade operations. With expert financial guidance and strategic support, the company gained access to flexible funding solutions to support business growth and expansion.
                  </p>
                  <p className="story__name">
                    Wygold LLC
                  </p>
                  <p className="story__meta">
                    Revolving line of credit
                  </p>
                </li>
                <li className="story">
                  <span className="story__logo">
                    <Image src="/img/logo-gametaco.png" alt="GameTaco logo" width={610} height={130} loading="eager" />
                  </span>
                  {" "}
                  <svg className="story__quote" viewBox="0 0 32 24" aria-hidden="true">
                    <path d="M0 24V14C0 6 4 1 12 0l1.5 3C9.5 4.5 8 7 8 10h5v14H0zm18 0V14c0-8 4-13 12-14l1.5 3C27.5 4.5 26 7 26 10h5v14H18z"></path>
                  </svg>
                  <p className="story__text">
                    GEMM assisted GameTaco in securing the funding needed to support its expansion goals. With strategic business and financial support, GameTaco was able to unlock new growth opportunities, expand its reach, and strengthen its market presence.
                  </p>
                  <p className="story__name">
                    GameTaco
                  </p>
                  <p className="story__meta">
                    Expansion funding
                  </p>
                </li>
              </ul>
            </div>
            <div className="stories__dots" id="storiesDots" role="tablist" aria-label="Story pages"></div>
          </div>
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
      <section className="blog" id="resources" aria-labelledby="blogTitle">
        <div className="blog__inner">
          <header className="blog__head">
            <h2 className="blog__title" id="blogTitle">
              Great business resources from industry leaders
            </h2>
            <Link className="btn btn--ghost" href="/blog/" prefetch={false}>
              View all articles
            </Link>
          </header>
          <div className="blog__grid">
            <article className="post">
              <Link className="post__media" href="/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog-1.jpg" width={900} height={600} alt="" loading="lazy" />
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
                  Understanding the differences in entrepreneurship: a US and international perspective
                </Link>
              </h3>
              <Link className="link" href="/blog/understanding-the-differences-in-entrepreneurship-a-us-and-international-perspective/" aria-label="Read article: Understanding the differences in entrepreneurship" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post">
              <Link className="post__media" href="/blog/how-to-utilize-social-media-to-identify-investors/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog-2.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <div className="post__chips">
                <span className="chip">
                  Business
                </span>
              </div>
              <h3 className="post__title">
                <Link href="/blog/how-to-utilize-social-media-to-identify-investors/" prefetch={false}>
                  How to use social media to identify investors
                </Link>
              </h3>
              <Link className="link" href="/blog/how-to-utilize-social-media-to-identify-investors/" aria-label="Read article: How to use social media to identify investors" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post">
              <Link className="post__media" href="/blog/top-10-entrepreneurial-cities-in-the-united-states/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/blog-3.jpg" width={900} height={600} alt="" loading="lazy" />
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
              <Link className="link" href="/blog/top-10-entrepreneurial-cities-in-the-united-states/" aria-label="Read article: Top 10 entrepreneurial cities in the United States" prefetch={false}>
                {"Read article "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="partners" id="partners" aria-labelledby="partnersTitle">
        <div className="partners__inner">
          <h2 className="partners__title" id="partnersTitle">
            Affiliate partners in the USA
          </h2>
        </div>
        <div className="marquee" role="group" aria-label="Affiliate partner logos">
          <div className="marquee__row" data-speed="60">
            <ul className="marquee__track">
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/CITI.jpg" width={400} height={400} alt="Citi" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/UXDLAB.jpg" width={400} height={400} alt="UXDLab" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/KFW-DEG.jpg" width={400} height={400} alt="KfW DEG" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/EXIM.jpg" width={400} height={400} alt="Export-Import Bank of the United States" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/FMO.jpg" width={400} height={400} alt="FMO, the Entrepreneurial Development Bank" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/ATLAS.jpg" width={400} height={400} alt="Atlas Revenue AI" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/MIGA.jpg" width={400} height={400} alt="MIGA" loading="lazy" draggable="false" />
                </span>
              </li>
              <li data-o>
                <span className="ptile">
                  <Image src="/img/partners/DBC.jpg" width={400} height={400} alt="Daniel, Russell, Charles and Co." loading="lazy" draggable="false" />
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="partners__inner powered">
          <h3 className="powered__title">
            Powered by Daniel, Russell, Charles and Co.
          </h3>
          <p className="powered__text">
            GEMM is proudly backed and endorsed by our parent organization, Daniel, Russell, Charles Co. They stand as a foremost provider of business consulting and planning solutions, focusing on finance and pioneering entrepreneurial strategies.
          </p>
        </div>
      </section>
    </main>
  );
}
