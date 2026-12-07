import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Forum | GEMM" },
  description: "Join the GEMM online forum: share insights, seek assistance and connect with entrepreneurs and investors on starting companies, fundraising and more.",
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
            Forum
          </h1>
          <p className="phero__lead">
            Join the conversations. Share insights. Seek assistance.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="welcome" aria-labelledby="welTitle">
        <div className="sec__inner ioy-intro">
          <div>
            <h2 className="sec__title" id="welTitle">
              Welcome to the GEMM online forum
            </h2>
            <p className="who__big">
              Our platform allows the GEMM community to better capture and vet global business and financial opportunities, while efficiently integrating diverse global talent and resources to drive innovation into existing markets.
            </p>
          </div>
          <div>
            <p className="ioy-p">
              Welcome to the GEMM Online Forum, where entrepreneurs and investors exchange ideas and engage in dynamic discussions. This platform is specifically designed for individuals passionate about starting companies, raising capital, and understanding the investor perspective. Whether you’re an aspiring entrepreneur or an experienced investor, this forum offers an invaluable space to connect with like-minded individuals who share your drive for innovation and growth.
            </p>
            <div className="ioy-actions">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Be a member
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/login/" prefetch={false}>
                Log in
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="topics" aria-labelledby="topTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="topTitle">
              Join the topics
            </h2>
            <p className="ten__lead">
              Six discussion areas for founders and investors, from launching a startup to building lasting partnerships.
            </p>
          </div>
          <ul className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Starting companies
              </h3>
              <p>
                Share experiences, challenges, and success stories related to launching startups. Discuss essential steps like market research, product development, team building, and initial business strategies.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Fundraising strategies
              </h3>
              <p>
                Explore methods and strategies for raising capital, such as venture capital, angel investment, crowdfunding, or bootstrapping. Share practical tips for investor pitches, business plans, and attracting potential investors.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Investor perspectives
              </h3>
              <p>
                Gain insights into what investors seek when evaluating opportunities. Discuss market potential, scalability, team strength, and financial projections. Understand due diligence and align with investor expectations.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                04
              </span>
              <h3 className="ten__t">
                Industry-specific discussions
              </h3>
              <p>
                Dive into sector-specific discussions like technology, healthcare, renewable energy, e-commerce, and more. Explore trends, challenges, and opportunities, and share sector-specific knowledge.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                05
              </span>
              <h3 className="ten__t">
                Entrepreneurial mindset and skills
              </h3>
              <p>
                Discuss the mindset, skills, and qualities required for entrepreneurial success. Share personal development strategies, time management techniques, and effective communication practices.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                06
              </span>
              <h3 className="ten__t">
                Investor-founder relationships
              </h3>
              <p>
                Explore dynamics between investors and founders. Discuss strategies for building strong relationships, managing expectations, and navigating conflicts. Share experiences and best practices for successful partnerships.
              </p>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec sec--cream" id="rules" aria-labelledby="rulesTitle">
        <div className="sec__inner com">
          <div className="com__head">
            <h2 className="sec__title" id="rulesTitle">
              Participant guidelines
            </h2>
            <p className="com__lead">
              Keep the forum useful, respectful and safe for everyone who takes part.
            </p>
          </div>
          <ul className="com__list">
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                01
              </span>
              <div>
                <h3 className="ben__t">
                  Respectful and professional communication
                </h3>
                <p className="ben__p">
                  Treat all members respectfully, professionally, and courteously. Engage in constructive discussions without personal attacks, derogatory language, or harassment.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                02
              </span>
              <div>
                <h3 className="ben__t">
                  Relevant and informative discussions
                </h3>
                <p className="ben__p">
                  Keep the conversations focused on entrepreneurship, starting companies, raising capital, and the investor perspective. Share valuable insights, thought-provoking questions, and practical advice that benefits the community.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                03
              </span>
              <div>
                <h3 className="ben__t">
                  High-quality contributions
                </h3>
                <p className="ben__p">
                  Strive for well-reasoned and informative posts. Support your arguments with relevant examples, data, or experiences. Avoid spam, self-promotion, or unrelated content.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                04
              </span>
              <div>
                <h3 className="ben__t">
                  Networking and collaboration
                </h3>
                <p className="ben__p">
                  Actively seek opportunities for networking and collaboration within the community. Connect with potential co-founders, partners, or investors who can contribute to your entrepreneurial journey. Share resources, seek feedback, and explore synergies.
                </p>
              </div>
            </li>
            <li className="ben">
              <span className="ben__n" aria-hidden="true">
                05
              </span>
              <div>
                <h3 className="ben__t">
                  Respect investor confidentiality
                </h3>
                <p className="ben__p">
                  While discussing the investor perspective is encouraged, respect the confidentiality of individual investors and refrain from disclosing sensitive or proprietary information shared privately.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <section className="cta" id="join" aria-labelledby="ctaTitle">
        <div className="cta__inner">
          <div className="cta__media">
            <Image src="/img/cta-hands.jpg" width={581} height={872} alt="Colleagues joining hands over a table of documents" loading="lazy" />
          </div>
          <div className="cta__text">
            <h2 className="cta__title" id="ctaTitle">
              Empower your entrepreneurial journey
            </h2>
            <p className="cta__lead">
              Join the GEMM Online Forum today and unlock a world of entrepreneurial expertise, networking opportunities, and valuable insights. Actively participate, collaborate, and share knowledge with fellow members to enhance your entrepreneurial journey.
            </p>
            <p className="cta__lead">
              Don’t miss out on the chance to tap into a wealth of resources, expand your network, and fuel your success. Get started now and make your mark on the GEMM community. We can’t wait to see your contributions!
            </p>
            <div className="cta__actions">
              <Link className="btn btn--gold" href="/plans/" prefetch={false}>
                Be a member
              </Link>
              {" "}
              <Link className="btn btn--ghost" href="/members/" prefetch={false}>
                Members area
              </Link>
            </div>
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
            <article className="post post--svc">
              <Link className="post__media" href="/services/management-consulting/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-management-consulting.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <h3 className="post__title">
                <Link href="/services/management-consulting/" prefetch={false}>
                  Management consulting
                </Link>
              </h3>
              <p className="post__text">
                GEMM (Global Emerging Market Manager) empowers businesses to expand into global emerging markets through comprehensive Management Consulting services. Our seasoned professionals conduct extensive research to identify lucrative opportunities in dynamic markets.
              </p>
              <Link className="link" href="/services/management-consulting/" aria-label="Learn more about Management consulting" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc">
              <Link className="post__media" href="/services/us-eu-trading/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-us-eu-trading.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <h3 className="post__title">
                <Link href="/services/us-eu-trading/" prefetch={false}>
                  US and EU trading
                </Link>
              </h3>
              <p className="post__text">
                Our experienced team offers comprehensive support to businesses expanding and acquiring new customers in the US and EU. We navigate intricate trade regulations, market dynamics, and cultural nuances to ensure a smooth trading experience.
              </p>
              <Link className="link" href="/services/us-eu-trading/" aria-label="Learn more about US and EU trading" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article className="post post--svc">
              <Link className="post__media" href="/services/management-analysis/" tabIndex="-1" aria-hidden="true" prefetch={false}>
                <Image src="/img/services/card-management-analysis.jpg" width={900} height={600} alt="" loading="lazy" />
              </Link>
              <h3 className="post__title">
                <Link href="/services/management-analysis/" prefetch={false}>
                  Management analysis and evaluation
                </Link>
              </h3>
              <p className="post__text">
                Our Management Analysis and Evaluation service helps businesses assess and improve their products and services. We employ a comprehensive approach, combining market research, data analysis, and industry insights to provide actionable growth recommendations.
              </p>
              <Link className="link" href="/services/management-analysis/" aria-label="Learn more about Management analysis and evaluation" prefetch={false}>
                {"Learn more "}
                <span aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
