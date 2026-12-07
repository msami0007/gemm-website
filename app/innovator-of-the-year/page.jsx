import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Innovator of the Year | GEMM" },
  description: "GEMM’s Innovator of the Year contest: create a profile, submit an NDA, and upload a video pitch for a chance to win premium entrepreneur services and meet investors.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero phero--award" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-1.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Innovator of the Year
          </h1>
          <p className="phero__lead">
            Welcome to GEMM’s exclusive entrepreneurial contest, where innovation takes center stage.
          </p>
        </div>
        <div className="phero__fg">
          <Image src="/img/award-plaque.jpg" width={600} height={628} alt="The GEMM Innovator of the Year award plaque" loading="eager" />
        </div>
      </section>
      <section className="sec sec--cream" id="welcome" aria-labelledby="welTitle">
        <div className="sec__inner ioy-intro">
          <div>
            <h2 className="sec__title" id="welTitle">
              Where innovation takes center stage
            </h2>
            <p className="who__big">
              Our mission is to create an inclusive and welcoming community where people can come together, share experiences, and make lasting memories.
            </p>
          </div>
          <div>
            <p className="ioy-p">
              As an online community of investors and entrepreneurs, GEMM is dedicated to fostering connections, growth, and success. This competition provides a golden opportunity for aspiring entrepreneurs to shine, present their groundbreaking business ideas, and potentially secure valuable investment capital.
            </p>
            <p className="notice">
              <span>
                The Free plan is required to join the contest.
              </span>
              {" "}
              <Link className="link" href="/plans/#free" prefetch={false}>
                See the Free plan
              </Link>
            </p>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="contest" aria-labelledby="conTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="conTitle">
              The contest
            </h2>
            <p className="ten__lead">
              To participate, simply create a profile, submit a Non-Disclosure Agreement (NDA), and upload a video pitch targeting potential investors. Our contest aims to stimulate entrepreneurship, nurture innovative thinking, and significantly boost emerging businesses.
            </p>
          </div>
          <ol className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Create a profile
              </h3>
              <p>
                A Free plan membership is required to join the contest.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Submit your NDA
              </h3>
              <p>
                Send in your Non-Disclosure Agreement with your entry.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Upload a video pitch
              </h3>
              <p>
                Aim your pitch at potential investors.
              </p>
            </li>
          </ol>
          <div className="ioy-actions">
            <Link className="btn btn--gold" href="/register/integrated-partner/" prefetch={false}>
              Enter the contest
            </Link>
            {" "}
            <a className="btn btn--ghost" href="https://gemm.me/wp-content/uploads/2023/05/GEMM.pdf-NDA51523.pdf" target="_blank" rel="noopener">
              Download the NDA
            </a>
          </div>
        </div>
      </section>
      <section className="sec sec--cream" id="why" aria-labelledby="whyTitle">
        <div className="sec__inner">
          <h2 className="sec__title" id="whyTitle">
            Why participate?
          </h2>
          <div className="ioy-grid ioy-grid--2">
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Unmatched exposure
              </h3>
              <ul className="checks">
                <li>
                  Present your pitch to experienced investors and fellow entrepreneurs.
                </li>
                <li>
                  Expand your network by connecting with potential partners, mentors, and customers.
                </li>
                <li>
                  Establish your brand and gain visibility within the entrepreneurial community.
                </li>
              </ul>
            </article>
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Comprehensive entrepreneurial services
              </h3>
              <ul className="checks">
                <li>
                  Win free access to our premium Entrepreneur services, designed to equip you with the tools for success.
                </li>
                <li>
                  Benefit from expert guidance and resources to navigate your entrepreneurial journey.
                </li>
              </ul>
            </article>
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Feedback and growth
              </h3>
              <ul className="checks">
                <li>
                  Receive constructive feedback from successful investors and entrepreneurs.
                </li>
                <li>
                  Identify areas for improvement and refinement in your business model or pitch.
                </li>
              </ul>
            </article>
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Potential for investment
              </h3>
              <ul className="checks">
                <li>
                  Catch the attention of potential investors who can provide the necessary capital to launch or scale your business.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="included" aria-labelledby="incTitle">
        <div className="sec__inner">
          <h2 className="sec__title" id="incTitle">
            What’s included in the free services?
          </h2>
          <div className="ioy-grid ioy-grid--3">
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Expert guidance
              </h3>
              <ul className="checks">
                <li>
                  Engage in one-on-one mentorship sessions with established entrepreneurs.
                </li>
                <li>
                  Receive hands-on support from business strategists to refine your business model.
                </li>
              </ul>
            </article>
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Learning materials
              </h3>
              <ul className="checks">
                <li>
                  Access a comprehensive library of entrepreneurial resources, including ebooks and learning materials.
                </li>
                <li>
                  Participate in webinars and workshops conducted by industry experts.
                </li>
              </ul>
            </article>
            <article className="ioy-card">
              <h3 className="ioy-card__t">
                Community benefits
              </h3>
              <ul className="checks">
                <li>
                  Join a global community of entrepreneurs and investors.
                </li>
                <li>
                  Share ideas, seek advice, and gain inspiration from like-minded individuals.
                </li>
              </ul>
            </article>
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
