import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "About | GEMM, Global Emerging Market Manager" },
  description: "GEMM empowers global innovators to capture and vet worldwide business and financial opportunities. Learn who we are, who we serve, and what drives us.",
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
            About GEMM
          </h1>
          <p className="phero__lead">
            We empower global innovators to capture better and vet worldwide business and financial opportunities, while efficiently integrating diverse international talent and resources to drive innovation into existing markets.
          </p>
        </div>
      </section>
      <nav className="subnav" aria-label="On this page">
        <div className="subnav__inner">
          <a href="#who">
            Who we are
          </a>
          {" "}
          <a href="#vision">
            Vision and mission
          </a>
          {" "}
          <a href="#tenets">
            Core tenets
          </a>
          {" "}
          <a href="#faq">
            FAQ
          </a>
          {" "}
          <a href="#team">
            Our team
          </a>
          {" "}
          <a href="#stories">
            Results
          </a>
        </div>
      </nav>
      <section className="sec sec--cream who" id="who" aria-labelledby="whoTitle">
        <div className="sec__inner">
          <div className="who__grid">
            <div className="who__text">
              <h2 className="sec__title" id="whoTitle">
                Who we are
              </h2>
              <p className="who__big">
                We aim to empower businesses and individuals to reach their full potential while fostering global economic growth and development.
              </p>
              <p className="who__p">
                We aim to help entrepreneurs, businesses, academic institutions, and governments overcome the barriers to innovation. The GEMM platform minimizes these barriers and fosters a culture of creativity and collaboration.
              </p>
            </div>
            <figure className="who__media">
              <Image src="/img/award-plaque.jpg" width={600} height={628} alt="The GEMM Innovator of the Year award plaque" loading="lazy" />
            </figure>
          </div>
          <div className="dl">
            <a className="dl__card" href="https://gemm.me/wp-content/uploads/2023/05/GEMM-Brochure-.pdf" target="_blank" rel="noopener">
              <Image src="/img/about/brochure-cover.jpg" width={400} height={508} alt="" loading="lazy" />
              {" "}
              <span className="dl__body">
                <span className="dl__t">
                  GEMM brochure
                </span>
                <span className="dl__p">
                  Download and view the free copy of the GEMM brochure.
                </span>
                <span className="link">
                  {"Download "}
                  <span aria-hidden="true">
                    ↓
                  </span>
                </span>
              </span>
            </a>
            {" "}
            <a className="dl__card" href="https://gemm.me/wp-content/uploads/2026/04/GEMM-Outlook_2026-1.pdf" target="_blank" rel="noopener">
              <Image src="/img/about/outlook-cover.jpg" width={232} height={300} alt="" loading="lazy" />
              {" "}
              <span className="dl__body">
                <span className="dl__t">
                  GEMM Outlook 2026
                </span>
                <span className="dl__p">
                  Download and view our outlook for the year ahead.
                </span>
                <span className="link">
                  {"Download "}
                  <span aria-hidden="true">
                    ↓
                  </span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>
      <section className="sec sec--white aud" id="audience" aria-labelledby="audTitle">
        <div className="sec__inner">
          <h2 className="sec__title sec__title--center" id="audTitle">
            Who is GEMM for?
          </h2>
          <div className="switch" id="audSwitch" role="tablist" aria-label="Audiences">
            <span className="switch__thumb" aria-hidden="true"></span>
            {" "}
            <button className="switch__tab" role="tab" id="atab-entrepreneurs" aria-selected="true" aria-controls="apanel-entrepreneurs">
              Entrepreneurs
            </button>
            {" "}
            <button className="switch__tab" role="tab" id="atab-corporations" aria-selected="false" aria-controls="apanel-corporations" tabIndex="-1">
              Corporations
            </button>
            {" "}
            <button className="switch__tab" role="tab" id="atab-academia" aria-selected="false" aria-controls="apanel-academia" tabIndex="-1">
              Academia
            </button>
            {" "}
            <button className="switch__tab" role="tab" id="atab-investors" aria-selected="false" aria-controls="apanel-investors" tabIndex="-1">
              Investors
            </button>
          </div>
          <div className="aud__card">
            <div className="aud__panel" role="tabpanel" id="apanel-entrepreneurs" aria-labelledby="atab-entrepreneurs">
              <div className="aud__copy">
                <h3 className="aud__title">
                  For entrepreneurs
                </h3>
                <p>
                  The entrepreneur can benefit from the various resources that GEMM provides. These resources include an extensive global professional network with potential business partners who want to diversify their activities, business development tools, support from GEMM, funding opportunities, execution services, and expertise from international trade experts.
                </p>
              </div>
              <div className="aud__list">
                <p className="aud__lead">
                  For entrepreneurs, GEMM provides access to
                </p>
                <ul className="checks">
                  <li>
                    Business development services that support their business’ level of maturity
                  </li>
                  <li>
                    A professional network of a variety of investment partners to support funding needs
                  </li>
                  <li>
                    An expanded entrepreneurship community that sparks further innovation
                  </li>
                </ul>
              </div>
            </div>
            <div className="aud__panel" role="tabpanel" id="apanel-corporations" aria-labelledby="atab-corporations" hidden>
              <div className="aud__copy">
                <h3 className="aud__title">
                  For corporations
                </h3>
                <p>
                  The GEMM platform helps developed corporations overcome the persistent challenge of innovation and growth in a mature and limited environment. It also helps developing businesses access the resources and skillsets they need to thrive. By using the GEMM platform, corporations can discover new global business opportunities, recruit entrepreneurial GEMM talent, and gain more insight into the growth potential of emerging global markets.
                </p>
              </div>
              <div className="aud__list">
                <p className="aud__lead">
                  For corporations, GEMM provides access to
                </p>
                <ul className="checks">
                  <li>
                    New global business opportunities
                  </li>
                  <li>
                    Entrepreneurial GEMM talent to recruit
                  </li>
                  <li>
                    Insight into the growth potential of emerging global markets
                  </li>
                </ul>
              </div>
            </div>
            <div className="aud__panel" role="tabpanel" id="apanel-academia" aria-labelledby="atab-academia" hidden>
              <div className="aud__copy">
                <h3 className="aud__title">
                  For academia
                </h3>
                <p>
                  Academic institutions can benefit from joining a global innovation program that offers more career opportunities, research support, and accreditation. These benefits can help attract and enroll more students, especially international ones who face challenges after graduation due to visa restrictions. Moreover, the program’s network and business relationships can enhance alumni retention and value.
                </p>
              </div>
              <div className="aud__list">
                <p className="aud__lead">
                  For academia, GEMM provides access to
                </p>
                <ul className="checks">
                  <li>
                    Broader global investment interest for academic research
                  </li>
                  <li>
                    A professional network that can enhance student opportunities
                  </li>
                  <li>
                    Global ideas to enhance academic research
                  </li>
                </ul>
              </div>
            </div>
            <div className="aud__panel" role="tabpanel" id="apanel-investors" aria-labelledby="atab-investors" hidden>
              <div className="aud__copy">
                <h3 className="aud__title">
                  For investors
                </h3>
                <p>
                  The GEMM platform offers a valuable opportunity for investors who want to diversify and grow their investments in global emerging markets. The platform allows investors to access the talent, information, and resources they need to vet and execute various market opportunities. Moreover, the platform provides an integrated entrepreneurial and business network, a business development support system, and active management, which help increase investors’ trust and retention.
                </p>
              </div>
              <div className="aud__list">
                <p className="aud__lead">
                  For investors, GEMM provides access to
                </p>
                <ul className="checks">
                  <li>
                    New market, global, and growth investment opportunities
                  </li>
                  <li>
                    Management and execution services to deploy project investments
                  </li>
                  <li>
                    An entrepreneurship community with public layers of information, including the entrepreneur’s focus areas, history, and network
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--cream" id="community" aria-labelledby="comTitle">
        <div className="sec__inner com">
          <div className="com__head">
            <h2 className="sec__title" id="comTitle">
              Join our community and unlock a world of possibilities
            </h2>
            <p className="com__lead">
              GEMM recognizes the value of a strong network and the potential of collective ideas. That is why we have created a safe and engaging environment for corporate investors and entrepreneurs from all over the world to come together and make a difference.
            </p>
            <Link className="btn btn--gold" href="/plans/" prefetch={false}>
              Join free
            </Link>
          </div>
          <ul className="com__list">
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                01
              </span>
              <div>
                <h3 className="ben__t">
                  Connect with like-minded individuals
                </h3>
                <p className="ben__p">
                  Build meaningful connections with fellow investors, entrepreneurs, and innovators who share your passion for driving change and innovation.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                02
              </span>
              <div>
                <h3 className="ben__t">
                  Share your thoughts and ideas
                </h3>
                <p className="ben__p">
                  GEMM offers an open and inclusive environment where you can freely share your thoughts, ideas, and experiences, fostering valuable discussions and collaboration.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                03
              </span>
              <div>
                <h3 className="ben__t">
                  Collaborate on transformative projects
                </h3>
                <p className="ben__p">
                  Find partners to collaborate on projects that have the potential to revolutionize industries and create a positive impact on society.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                04
              </span>
              <div>
                <h3 className="ben__t">
                  Access exclusive content and learning resources
                </h3>
                <p className="ben__p">
                  Stay ahead of the game with access to exclusive content, online learning resources, webinars, and events that keep you updated on the latest trends and developments in your industry.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                05
              </span>
              <div>
                <h3 className="ben__t">
                  Stay at the forefront of innovation
                </h3>
                <p className="ben__p">
                  GEMM empowers you to be at the forefront of innovation, helping you stay ahead of the curve and drive meaningful change.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--white vm" id="vision" aria-labelledby="vmTitle">
        <div className="sec__inner vm__grid">
          <figure className="vm__media">
            <Image src="/img/about/singapore-aerial.jpg" width={800} height={1067} alt="Aerial view of apartment blocks in Singapore" loading="lazy" />
          </figure>
          <div className="vm__text">
            <h2 className="sr" id="vmTitle">
              Vision and mission
            </h2>
            <div className="vm__block">
              <h3 className="vm__h">
                Vision
              </h3>
              <p className="vm__p">
                Our vision is to empower the next generation of global entrepreneurs and help them bring their innovations to market at speed and scale.
              </p>
            </div>
            <div className="vm__block">
              <h3 className="vm__h">
                Mission
              </h3>
              <p className="vm__p">
                At GEMM, our mission is to empower and prepare millennials for successful careers as purpose-driven innovators.
              </p>
              <p className="vm__s">
                We believe that the next generation of entrepreneurs and intrapreneurs are poised to make a meaningful impact on the global market, and we’re here to help them achieve their goals.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--cream" id="tenets" aria-labelledby="tenTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="tenTitle">
              Three core tenets of entrepreneurship
            </h2>
            <p className="ten__lead">
              Our solution is at the heart of these three tenets, facilitating global opportunities and providing management and execution support where needed. Our platform allows the GEMM community to capture better and vet worldwide business and financial opportunities while efficiently integrating diverse global talent and resources to drive innovation into existing markets.
            </p>
          </div>
          <ul className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Entrepreneurship
              </h3>
              <p>
                Driving innovation through entre- and intrapreneurs.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Academia
              </h3>
              <p>
                Made up of universities and graduate programs.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Investments
              </h3>
              <p>
                Provided by investors and corporations.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--white faq" id="faq" aria-labelledby="faqTitle">
        <div className="sec__inner faq__grid">
          <div className="faq__intro">
            <h2 className="sec__title" id="faqTitle">
              What is GEMM?
            </h2>
            <p className="faq__lead">
              GEMM is a global service that helps millennials find and pursue their purpose-driven careers as innovators. We provide access to a network of mentors, peers, and investors to help them polish and realize their ideas, and the opportunity to collaborate with other fellows across the globe through our GEMM app.
            </p>
            <figure className="faq__media">
              <Image src="/img/about/singapore-marina.jpg" width={800} height={800} alt="Marina Bay Sands and the Singapore skyline at dusk" loading="lazy" />
            </figure>
          </div>
          <div className="acc" id="acc">
            <div className="acc__item is-open">
              <h3 className="acc__h">
                <button className="acc__btn" type="button" id="aq0" aria-expanded="true" aria-controls="aa0">
                  <span>
                    What are GEMM’s core tenets?
                  </span>
                  <span className="acc__ic" aria-hidden="true"></span>
                </button>
              </h3>
              <div className="acc__panel" id="aa0" role="region" aria-labelledby="aq0">
                <div className="acc__body">
                  <p>
                    GEMM’s core tenets are Entrepreneurship, Academia, and Investments. These core tenets form the foundation of our approach to innovation and allow us to create a brighter future.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc__item">
              <h3 className="acc__h">
                <button className="acc__btn" type="button" id="aq1" aria-expanded="false" aria-controls="aa1">
                  <span>
                    What kind of support is available through GEMM?
                  </span>
                  <span className="acc__ic" aria-hidden="true"></span>
                </button>
              </h3>
              <div className="acc__panel" id="aa1" role="region" aria-labelledby="aq1">
                <div className="acc__body">
                  <p>
                    GEMM offers support through a team of experienced Accounting, IT, Operations, Legal, and Compliance professionals. We also have Risk Management, Financial Analysis, Trading, and Deal Origination experts.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc__item">
              <h3 className="acc__h">
                <button className="acc__btn" type="button" id="aq2" aria-expanded="false" aria-controls="aa2">
                  <span>
                    How can I get involved with GEMM?
                  </span>
                  <span className="acc__ic" aria-hidden="true"></span>
                </button>
              </h3>
              <div className="acc__panel" id="aa2" role="region" aria-labelledby="aq2">
                <div className="acc__body">
                  <p>
                    To get involved with GEMM, you can join our community and become an Innovation Fellow. As an Innovation Fellow, you will have access to our network of mentors, peers, and investors to help you bring your ideas to life.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc__item">
              <h3 className="acc__h">
                <button className="acc__btn" type="button" id="aq3" aria-expanded="false" aria-controls="aa3">
                  <span>
                    What does GEMM do to drive innovation?
                  </span>
                  <span className="acc__ic" aria-hidden="true"></span>
                </button>
              </h3>
              <div className="acc__panel" id="aa3" role="region" aria-labelledby="aq3">
                <div className="acc__body">
                  <p>
                    GEMM empowers global innovators to capture better and vet global business and financial opportunities while efficiently integrating diverse global talent and resources to drive innovation into existing markets. We also support millennials who want to make a difference by providing them with the opportunity to become Innovation Fellows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--cream" id="team" aria-labelledby="teamTitle">
        <div className="sec__inner">
          <div className="team__head">
            <h2 className="sec__title" id="teamTitle">
              The Global Emerging Market Manager
            </h2>
            <p className="team__lead">
              Global Emerging Market Manager’s primary mission is to improve the economic status of its clients by providing them with quality business consulting, finance, and investment opportunity services as businesses, as individuals, and as governments in regional, national and global areas.
            </p>
          </div>
          <ul className="team__grid">
            <li className="tm">
              <span className="tm__n" aria-hidden="true">
                01
              </span>
              <h3 className="tm__t">
                Financier and philanthropist
              </h3>
              <p>
                Prolific financier and philanthropist who supports entrepreneurial growth.
              </p>
            </li>
            <li className="tm">
              <span className="tm__n" aria-hidden="true">
                02
              </span>
              <h3 className="tm__t">
                Technology strategist
              </h3>
              <p>
                Experienced technology strategist who has worked with Fortune-ranked companies and previously held positions at Gartner and Accenture.
              </p>
            </li>
            <li className="tm">
              <span className="tm__n" aria-hidden="true">
                03
              </span>
              <h3 className="tm__t">
                Serial entrepreneur
              </h3>
              <p>
                Serial entrepreneur and marketing executive who stays ahead of the latest marketing trends.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--white endorse" id="endorse" aria-label="Parent organization">
        <div className="partners__inner powered">
          <h3 className="powered__title">
            Powered by Daniel, Russell, Charles and Co.
          </h3>
          <p className="powered__text">
            GEMM is proudly backed and endorsed by our parent organization, Daniel, Russell, Charles Co. They stand as a foremost provider of business consulting and planning solutions, focusing on finance and pioneering entrepreneurial strategies.
          </p>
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
    </main>
  );
}
