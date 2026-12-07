import Image from "next/image";

export const metadata = {
  title: { absolute: "Diversity and inclusion statement | GEMM" },
  description: "Our commitment to a diverse, inclusive and respectful community.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero phero--legal" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-2.jpg" width={2200} height={860} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Diversity and inclusion statement
          </h1>
          <p className="phero__lead">
            Our commitment to a diverse, inclusive and respectful community.
          </p>
        </div>
      </section>
      <section className="sec sec--white post-body" aria-label="Diversity and inclusion statement">
        <div className="sec__inner">
          <article className="prose prose--legal">
            <p>
              <strong>
                Last updated: June 2023
              </strong>
            </p>
            <p>
              At GEMM, we are committed to fostering a diverse and inclusive environment for all individuals. Diversity is an essential strength that brings together unique perspectives, experiences, and talents. We are dedicated to creating a platform that celebrates and respects our users’ diverse identities, backgrounds, and abilities.
            </p>
            <p>
              Our commitment to diversity and inclusion extends to all aspects of our website. We strive to provide equal opportunities regardless of race, ethnicity, gender, sexual orientation, age, religion, nationality, disability, or other characteristics protected by applicable laws.
            </p>
            <p>
              We seek to build a community where everyone feels welcome, valued, and heard. We encourage open dialogue, collaboration, and mutual respect among our users. We are committed to promoting an inclusive culture that embraces diversity in all forms and provides a safe and inclusive space for individuals to connect, share, and engage with each other.
            </p>
            <p>
              GEMM’s dedication to continuously learning and evolving ensures that our platform remains inclusive and accessible. We are committed to addressing any biases or barriers and taking proactive steps to eliminate discrimination and promote equal opportunities.
            </p>
            <p>
              We invite all members of the GEMM community to join us in fostering a culture of diversity, inclusion, and mutual respect. Together, we can create a vibrant and inclusive community that celebrates the uniqueness of every individual and harnesses the power of diversity to drive positive change.
            </p>
            <p>
              At GEMM, diversity and inclusion are not just words but guiding principles that shape our community and drive our mission forward.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
