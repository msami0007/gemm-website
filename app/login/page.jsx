import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: { absolute: "Login | GEMM" },
  description: "Log in to your GEMM account to access your content.",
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
            Login
          </h1>
          <p className="phero__lead">
            Welcome to GEMM. Log in below to access your content.
          </p>
        </div>
      </section>
      <section className="sec sec--cream" id="signin" aria-labelledby="loginTitle">
        <div className="sec__inner auth">
          <div className="cform auth__card">
            <h2 className="auth__t" id="loginTitle">
              Log in to your account
            </h2>
            <form id="loginForm" noValidate>
              <div className="field">
                <label htmlFor="loginUser">
                  {"Username or email "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="loginUser" name="loginUser" type="text" required aria-required="true" autoComplete="username" aria-describedby="loginUserErr" />
                <p className="field__err" id="loginUserErr" aria-live="polite"></p>
              </div>
              <div className="field">
                <label htmlFor="loginPass">
                  {"Password "}
                  <span className="req" aria-hidden="true">
                    *
                  </span>
                </label>
                {" "}
                <input id="loginPass" name="loginPass" type="password" required aria-required="true" autoComplete="current-password" aria-describedby="loginPassErr" />
                <p className="field__err" id="loginPassErr" aria-live="polite"></p>
              </div>
              <div className="auth__row">
                <label className="check">
                  <input type="checkbox" name="remember" />
                  {" "}
                  <span>
                    Remember me
                  </span>
                </label>
                {" "}
                <a className="link" href="mailto:info@gemm.me?subject=Password%20reset">
                  Forgot password?
                </a>
              </div>
              <button className="btn btn--gold cform__submit" type="submit">
                Log in
              </button>
              <p className="auth__status" id="authStatus" role="status" aria-live="polite"></p>
            </form>
            <p className="auth__alt">
              {"New to GEMM? "}
              <Link className="link" href="/plans/" prefetch={false}>
                Join free
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
