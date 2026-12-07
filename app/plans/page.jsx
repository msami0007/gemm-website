import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Plans | GEMM" },
  description: "Choose a GEMM membership plan: Free, Gold or Platinum. Business consultation, private equity pitch days, global trade revolving lines and more.",
};

export default function Page() {
  return (
    <main id="main">
      <section className="phero" aria-labelledby="pageTitle">
        <div className="phero__bg">
          <Image src="/img/hero-bg-4.jpg" width={2200} height={1100} alt="" fetchPriority="high" loading="eager" />
        </div>
        <div className="phero__shade"></div>
        <div className="phero__content">
          <h1 className="phero__title" id="pageTitle">
            Plans
          </h1>
          <p className="phero__lead">
            Three memberships, one network. Start free, or upgrade to Gold or Platinum for global trade revolving lines, forum content uploads, and a 3-month discount.
          </p>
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
      <section className="sec sec--cream" id="compare" aria-labelledby="cmpTitle">
        <div className="sec__inner">
          <h2 className="sec__title" id="cmpTitle">
            Compare plans
          </h2>
          <div className="cmp-wrap">
            <table className="cmp">
              <caption className="sr">
                What each GEMM membership plan includes
              </caption>
              <thead>
                <tr>
                  <td></td>
                  <th scope="col">
                    <span className="cmp__name">
                      Free
                    </span>
                  </th>
                  <th scope="col" className="is-featured">
                    <span className="cmp__badge">
                      Most popular
                    </span>
                    <span className="cmp__name">
                      Gold
                    </span>
                  </th>
                  <th scope="col">
                    <span className="cmp__name">
                      Platinum
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    Comprehensive business consultation for one year
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Access to proactive private equity with quarterly pitch days
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Monthly meetings with a management support group
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Thought leadership access to GEMM community forums
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Assistance with business acquisition and monetization
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Global revolving lines
                  </th>
                  <td data-label="Free">
                    Global
                  </td>
                  <td data-label="Gold" className="is-featured">
                    Global trade
                  </td>
                  <td data-label="Platinum">
                    Global trade
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Forum content uploads
                  </th>
                  <td data-label="Free">
                    <span className="dash" aria-hidden="true">
                      –
                    </span>
                    <span className="sr">
                      Not included
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    Articles, videos, blog
                  </td>
                  <td data-label="Platinum">
                    Articles, blog, and more
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    3-month discount on your subscription
                  </th>
                  <td data-label="Free">
                    <span className="dash" aria-hidden="true">
                      –
                    </span>
                    <span className="sr">
                      Not included
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    Valid for 12 months
                  </th>
                  <td data-label="Free">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                  <td data-label="Platinum">
                    <span className="tick">
                      <span className="sr">
                        Included
                      </span>
                    </span>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="cmp__price">
                  <th scope="row">
                    Price
                  </th>
                  <td data-label="Free">
                    <strong>
                      Free
                    </strong>
                  </td>
                  <td data-label="Gold" className="is-featured">
                    <strong>
                      $37
                    </strong>
                    {" /month"}
                  </td>
                  <td data-label="Platinum">
                    <strong>
                      $56
                    </strong>
                    {" /month"}
                  </td>
                </tr>
                <tr className="cmp__cta">
                  <td className="cmp__empty"></td>
                  <td>
                    <Link className="btn btn--ghost" href="/register/integrated-partner/" prefetch={false}>
                      Enroll now
                    </Link>
                  </td>
                  <td className="is-featured">
                    <Link className="btn btn--gold" href="/register/gold-subscription/" prefetch={false}>
                      Enroll now
                    </Link>
                  </td>
                  <td>
                    <Link className="btn btn--ghost" href="/register/platinum-subscription/" prefetch={false}>
                      Enroll now
                    </Link>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </section>
      <section className="sec sec--white" id="free" aria-labelledby="freeTitle">
        <div className="sec__inner pd__grid">
          <div className="pd__text">
            <h2 className="sec__title" id="freeTitle">
              Free plan
            </h2>
            <p>
              A member of GEMM’s FREE Plan will gain exclusive access to a dynamic network and ecosystem designed to propel the growth of your brand and business. This membership offers a range of valuable benefits, including complimentary one-year business consultancy, expert guidance on finance, marketing, and operations, access to diverse business finance and private equity options, micro-loans, and startup grants, participation in a management advisory group, and the opportunity to connect with global support networks.
            </p>
            <p>
              This membership is tailor-made for ambitious entrepreneurs seeking to expand their brand and network, providing them with invaluable resources to elevate their business to new heights.
            </p>
          </div>
          <aside className="pd__card" aria-label="Free plan price">
            <p className="pd__name">
              Free plan
            </p>
            <p className="pd__price">
              Free
            </p>
            <p className="pd__note">
              Valid for 12 months
            </p>
            <Link className="btn btn--ghost" href="/register/integrated-partner/" prefetch={false}>
              Enroll now
            </Link>
            {" "}
            <a className="link" href="#compare">
              Compare plans
            </a>
          </aside>
        </div>
      </section>
      <section className="sec sec--cream" id="gold" aria-labelledby="goldTitle">
        <div className="sec__inner pd__grid">
          <div className="pd__text">
            <h2 className="sec__title" id="goldTitle">
              Gold plan
            </h2>
            <p>
              Upgrade to a Gold membership today and enjoy a three-month discount on your subscription. This exclusive offer grants you access to a range of premium perks and privileges, allowing you to experience enhanced features and unlock greater rewards. Don’t miss out on this limited-time opportunity to elevate your membership to new heights.
            </p>
            <p>
              With GEMM’s Gold membership plan, our primary objective is to assist innovators in connecting with venture capital and equity funding, enabling them to accelerate the growth of their businesses. This comprehensive 12-month plan encompasses many benefits, including access to private equity and capital for expansion, dedicated support for growth analysis and assistance, and networking opportunities with industry experts and fellow innovators. Additionally, it offers financing solutions to meet your business’s needs, encompassing operational capital, equipment, and expansion.
            </p>
            <p>
              As a valued member of our Advanced Consultancy tier, you will receive personalized support and tailored advice from our team of experts, specifically designed to help you achieve your unique goals and propel your business forward. Don’t hesitate to join GEMM now and unleash the full potential of your business growth!
            </p>
          </div>
          <aside className="pd__card" aria-label="Gold plan price">
            <p className="pd__name">
              Gold plan
            </p>
            <p className="pd__price">
              $37 /month
            </p>
            <p className="pd__note">
              Billed monthly for 12 months
            </p>
            <Link className="btn btn--gold" href="/register/gold-subscription/" prefetch={false}>
              Enroll now
            </Link>
            {" "}
            <a className="link" href="#compare">
              Compare plans
            </a>
          </aside>
        </div>
      </section>
      <section className="sec sec--white" id="platinum" aria-labelledby="platinumTitle">
        <div className="sec__inner pd__grid">
          <div className="pd__text">
            <h2 className="sec__title" id="platinumTitle">
              Platinum plan
            </h2>
            <p>
              Upgrade to a Platinum membership today and enjoy a three-month discount on your membership. This exclusive offer provides access to a range of premium perks and privileges, giving you a taste of enhanced features and unlocking exceptional rewards. Don’t miss out on this limited-time opportunity to elevate your membership and experience unparalleled benefits.
            </p>
            <p>
              GEMM’s Platinum membership plan is specifically designed for established organizations, offering them exclusive access to comprehensive business consultancy services to foster innovation and industry leadership. With a validity of 12 months, members will receive personalized support and guidance from our team of experts in private equity and capital expansion. Our dedicated team will also assist you with critical areas such as business acquisition, monetization, and global trade revolving lines.
            </p>
            <p>
              By joining the Platinum membership, we will work closely with you to identify growth opportunities, maximize profits, and ensure your organization remains highly competitive in your respective market. You will gain access to our extensive network of industry professionals and exclusive resources, providing invaluable support to achieve your business goals. Embrace the agility and relevance that GEMM brings to your organization by becoming a member today!
            </p>
          </div>
          <aside className="pd__card" aria-label="Platinum plan price">
            <p className="pd__name">
              Platinum plan
            </p>
            <p className="pd__price">
              $56 /month
            </p>
            <p className="pd__note">
              Billed monthly for 12 months
            </p>
            <Link className="btn btn--ghost" href="/register/platinum-subscription/" prefetch={false}>
              Enroll now
            </Link>
            {" "}
            <a className="link" href="#compare">
              Compare plans
            </a>
          </aside>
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
