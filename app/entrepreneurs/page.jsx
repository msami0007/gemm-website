import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Entrepreneurs | GEMM" },
  description: "Connect, learn and grow with GEMM: coaching, market research, private capital, investor partnerships and the Innovator of the Year award for entrepreneurs.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/entre/hero.jpg" width={2000} height={1333} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Find your place among the best
          </h1>
          <p className="phero__lead">
            Connect, learn, grow. Join the GEMM platform and go farther than you ever thought possible.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="join-the-best" aria-label="What GEMM offers entrepreneurs">
        <div className="sec__inner">
          <div className="ent-st__grid">
            <div className="ent-st">
              <h2 className="ent-st__h">
                Connect, learn, grow
              </h2>
              <p>
                Find your place among the shakers and movers in entrepreneurship. By joining the GEMM platform, you have the opportunity to become GEMM-certified through enrollment or sponsorship from a university. Our mission is to help entrepreneurs like you go farther than you ever thought possible.
              </p>
            </div>
            <div className="ent-st">
              <h2 className="ent-st__h">
                Growth, expansion, market maximization
              </h2>
              <p>
                By joining our program, entrepreneurs like you can achieve business goals within a set timeframe. It covers strategic planning, marketing, sales, financial management, and leadership development tailored to your needs.
              </p>
              <p>
                Our personalized coaching, mentoring, and supportive network of like-minded entrepreneurs can benefit you.
              </p>
            </div>
          </div>
          <p className="ent-line">
            With a results-oriented approach, GEMM ensures significant business growth. Elevate your business with GEMM’s services, leveraging personalized support and a holistic approach to achieve your goals. Let GEMM guide you on your journey to success.
          </p>
        </div>
      </section>
      <section className="sec sec--white" id="support" aria-labelledby="svTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="svTitle">
              Empowering entrepreneurs: nurturing success
            </h2>
            <p className="ten__lead">
              Supercharge your success! Sign up for GEMM services today and unlock comprehensive support to conquer your growth, efficiency, marketing, and management goals. Don’t settle for average. Thrive in today’s cutthroat marketplace with GEMM services.
            </p>
          </div>
          <ul className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Market research and analysis
              </h3>
              <p>
                Identify new growth opportunities and customer segments.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Business process optimization
              </h3>
              <p>
                Improve efficiency and reduce costs.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Technology consulting
              </h3>
              <p>
                Implement software solutions that streamline operations.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                04
              </span>
              <h3 className="ten__t">
                Branding and marketing strategy
              </h3>
              <p>
                Increase brand awareness and reach new customers.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                05
              </span>
              <h3 className="ten__t">
                Social media management and content creation
              </h3>
              <p>
                Engage with customers online.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                06
              </span>
              <h3 className="ten__t">
                Leadership coaching and team building
              </h3>
              <p>
                Develop a strong company culture and improve employee performance.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--cream" id="accelerate" aria-labelledby="accTitle">
        <div className="sec__inner ent-acc">
          <figure className="ent-acc__media">
            <Image src="/img/entre/accelerate.jpg" width={600} height={900} alt="Colleagues planning together around a shelf of books and a laptop" loading="lazy" />
          </figure>
          <div>
            <h2 className="sec__title" id="accTitle">
              Accelerate your growth
            </h2>
            <p className="com__lead">
              GEMM specializes in helping small and medium-sized businesses grow through private equity and capital solutions. We offer customized services tailored to each client’s unique needs, enabling entrepreneurs to achieve their goals efficiently.
            </p>
            <ul className="com__list">
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  01
                </span>
                <div>
                  <h3 className="ben__t">
                    Business coaching
                  </h3>
                  <p className="ben__p">
                    Personalized coaching in leadership, management, marketing, sales, and financial management for entrepreneurs.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  02
                </span>
                <div>
                  <h3 className="ben__t">
                    Market research
                  </h3>
                  <p className="ben__p">
                    Analyzing trends, customer needs, and competition to uncover growth opportunities.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  03
                </span>
                <div>
                  <h3 className="ben__t">
                    Financial analysis
                  </h3>
                  <p className="ben__p">
                    Understanding finances, making informed investment decisions, and devising growth strategies.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  04
                </span>
                <div>
                  <h3 className="ben__t">
                    Strategic planning
                  </h3>
                  <p className="ben__p">
                    Creating growth plans, setting goals, defining KPIs, and developing action plans.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  05
                </span>
                <div>
                  <h3 className="ben__t">
                    Networking opportunities
                  </h3>
                  <p className="ben__p">
                    Connect entrepreneurs with peers and experts at conferences and workshops.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec sec--white net" id="network" aria-labelledby="netTitle">
        <div className="sec__inner net__inner">
          <h2 className="net__title" id="netTitle">
            Network for growth and opportunities
          </h2>
          <p className="net__text">
            True magic happens when entrepreneurs come together and share their experiences. At GEMM, we encourage the continuous sharing of your journey. By learning from and collaborating with your peers, you tap into the collective wisdom of fellow entrepreneurs. Together, we can achieve greatness.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="innovator" aria-labelledby="ioyTitle">
        <div className="sec__inner ioy__grid">
          <div>
            <h2 className="sec__title" id="ioyTitle">
              Dare to innovate and win awards
            </h2>
            <p className="faq__lead">
              GEMM’s Entrepreneur Award provides a valuable opportunity for entrepreneurs. This competition provides a golden opportunity for aspiring entrepreneurs to shine, present their groundbreaking business ideas, and potentially secure valuable investment capital.
            </p>
            <p className="ioy__ask">
              Are you ready to win?
            </p>
            <Link className="btn btn--gold" href="/innovator-of-the-year/" prefetch={false}>
              Learn more
            </Link>
          </div>
          <figure className="who__media">
            <Image src="/img/award-plaque.jpg" width={600} height={628} alt="The GEMM Innovator of the Year award plaque" loading="lazy" />
          </figure>
        </div>
      </section>
      <section className="sec sec--white" id="advantages" aria-labelledby="advTitle">
        <div className="sec__inner">
          <div className="com">
            <div className="com__head">
              <h2 className="sec__title" id="advTitle">
                GEMM advantages for entrepreneurs
              </h2>
              <p className="com__lead">
                GEMM offers various services and benefits to entrepreneurs looking to expand their businesses and venture into new markets.
              </p>
            </div>
            <ul className="com__list">
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  01
                </span>
                <div>
                  <h3 className="ben__t">
                    Capital for growth
                  </h3>
                  <p className="ben__p">
                    We provide funding for equipment, acquisitions, and market expansion, empowering entrepreneurs to fuel their growth strategies and seize new opportunities.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  02
                </span>
                <div>
                  <h3 className="ben__t">
                    International business support
                  </h3>
                  <p className="ben__p">
                    GEMM offers comprehensive services to facilitate business operations in North America and Europe. We navigate the complexities of these markets, helping entrepreneurs establish a strong presence and leverage global opportunities.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  03
                </span>
                <div>
                  <h3 className="ben__t">
                    Private capital and equity
                  </h3>
                  <p className="ben__p">
                    We offer strategic investment solutions to businesses seeking growth and expansion. Our experienced team works closely with clients to structure investment packages that align with their unique needs, growth potential, and financial requirements.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  04
                </span>
                <div>
                  <h3 className="ben__t">
                    Investor partnerships
                  </h3>
                  <p className="ben__p">
                    GEMM facilitates partnerships between entrepreneurs and investors, creating opportunities for collaboration, expansion, and acquisitions on a global scale.
                  </p>
                </div>
              </li>
              <li className="ben">
                <span className="ben__n" aria-hidden="true">
                  05
                </span>
                <div>
                  <h3 className="ben__t">
                    Recognition and awards
                  </h3>
                  <p className="ben__p">
                    We celebrate entrepreneurial excellence by presenting awards such as Entrepreneur of the Year, which carries significant value and recognition. We also acknowledge innovation and the introduction of new products to the marketplace, emphasizing creativity and cutting-edge solutions.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <p className="ent-line">
            Partner with GEMM and unlock the potential for your business. We provide capital, international business support, private equity, investor partnerships, and recognition through prestigious awards. Together, we can drive your entrepreneurial journey towards success and create a lasting impact in the global marketplace.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="opportunities" aria-labelledby="oppTitle">
        <div className="sec__inner">
          <h2 className="sec__title" id="oppTitle">
            Entrepreneurship and intrapreneurship
          </h2>
          <div className="opp__grid">
            <article className="post post--svc">
              <Link className="post__media" href="/contact/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/entre/entrepreneurship.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <h3 className="post__title">
                <Link href="/contact/" prefetch={false}>
                  Entrepreneurship opportunities
                </Link>
              </h3>
              <p className="post__text">
                The university’s Innovation Center guides innovation Fellows in refining their business ideas and crafting investor pitches. GEMM provides impact investors access to a network of talented individuals and fundable innovation projects that align with their investment objectives.
              </p>
              <Link className="link" href="/contact/" aria-label="Learn more about entrepreneurship opportunities" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc">
              <Link className="post__media" href="/contact/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/entre/intrapreneurship.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <h3 className="post__title">
                <Link href="/contact/" prefetch={false}>
                  Intrapreneurship opportunities
                </Link>
              </h3>
              <p className="post__text">
                GEMM supports companies in maintaining their prominence and staying true to their purpose by facilitating innovative partnerships with skilled millennials. The program selects top-tier candidates to work as intrapreneurs with companies, addressing their innovation needs.
              </p>
              <Link className="link" href="/contact/" aria-label="Learn more about intrapreneurship opportunities" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="cta" id="join" aria-labelledby="ctaTitle">
        <div className="cta__inner">
          <div className="cta__media">
            <Image src="/img/entre/join.jpg" width={1100} height={733} alt="Colleagues reviewing a document together" loading="lazy" />
          </div>
          <div className="cta__text">
            <h2 className="cta__title" id="ctaTitle">
              Join GEMM and unleash your potential
            </h2>
            <p className="cta__lead">
              Experience accelerated business growth with GEMM’s comprehensive consultancy and support services. As a leading business training and consultancy provider, we specialize in helping start-ups and established businesses expand into new markets.
            </p>
            <p className="cta__lead">
              Are you ready to take the next step? Join us and embark on a journey of unprecedented success for your business. Unleash your true potential with our advanced consultancy and support services.
            </p>
            <div className="cta__actions">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Get started today
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/contact/" prefetch={false}>
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--cream endorse" aria-label="Parent organization">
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
