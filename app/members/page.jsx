import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Members | GEMM" },
  description: "The GEMM community forum is for members. Log in or join for free to take part in the discussions.",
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
            Members
          </h1>
          <p className="phero__lead">
            The GEMM community forum is where entrepreneurs and investors meet.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="members" aria-labelledby="memTitle">
        <div className="sec__inner">
          <div className="ten__head">
            <h2 className="sec__title" id="memTitle">
              The community is for members
            </h2>
            <p className="ten__lead">
              Log in to see the member community and join the discussions. If you are not a member yet, you can join for free and be part of it in minutes.
            </p>
          </div>
          <ul className="ten__grid">
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                01
              </span>
              <h3 className="ten__t">
                Join the conversations
              </h3>
              <p>
                Exchange ideas with entrepreneurs and investors in dynamic discussions.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                02
              </span>
              <h3 className="ten__t">
                Share insights
              </h3>
              <p>
                Post what you have learned and help others with practical advice.
              </p>
            </li>
            <li className="ten">
              <span className="ten__n" aria-hidden="true">
                03
              </span>
              <h3 className="ten__t">
                Seek assistance
              </h3>
              <p>
                Ask questions and get feedback from like-minded people.
              </p>
            </li>
          </ul>
          <div className="ioy-actions">
            <Link className="btn btn--gold" href="/login/" prefetch={false}>
              Log in
            </Link>
            {" "}
            <Link className="btn btn--ghost" href="/plans/" prefetch={false}>
              Join free
            </Link>
            {" "}
            <Link className="link" href="/forum/" style={{alignSelf: "center"}} prefetch={false}>
              {"Read the forum overview "}
              <span aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
