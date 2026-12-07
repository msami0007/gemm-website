import Image from "next/image";

export const metadata = {
  title: { absolute: "Cookie policy | GEMM" },
  description: "How GEMM uses cookies and similar technologies, and how you can control them.",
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
            Cookie policy
          </h1>
          <p className="phero__lead">
            How GEMM uses cookies and similar technologies, and how you can control them.
          </p>
        </div>
      </section>
      <section className="sec sec--white post-body" aria-label="Cookie policy">
        <div className="sec__inner">
          <article className="prose prose--legal">
            <p>
              <strong>
                Last updated May 18, 2023
              </strong>
            </p>
            <p>
              {"This Cookie Policy explains how Global Emerging Market Manager (GEMM), “we”, “us”, and “ours”) use cookies and similar technologies to recognize you when you visit our websites at "}
              <a href="http://www.GEMM.ME" rel="noopener">
                http://www.GEMM.ME
              </a>
              {" (“Websites”). It explains what these technologies are and why we use them, as well as your rights to control our use of them."}
            </p>
            <p>
              In some cases we may use cookies to collect personal information, or that becomes personal information if we combine it with other information. In such cases our Privacy Policy (
              <a href="http://www.GEMM.ME" rel="noopener">
                http://www.GEMM.ME
              </a>
              ) will apply in addition to this Cookie Policy.
            </p>
            <p>
              <strong>
                What are cookies?
              </strong>
            </p>
            <p>
              Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
            </p>
            <p>
              Cookies set by the website owner (in this case, Global Emerging Market Manager) are called “first party cookies”. Cookies set by parties other than the website owner are called “third party cookies”. Third party cookies enable third party features or functionality to be provided on or through the website (e.g. like advertising, interactive content and analytics). The parties that set these third party cookies can recognize your computer both when it visits the website in question and also when it visits certain other websites.
            </p>
            <p>
              <strong>
                Why do we use cookies?
              </strong>
            </p>
            <p>
              We use first and third party cookies for several reasons. Some cookies are required for technical reasons in order for our Websites to operate, and we refer to these as “essential” or “strictly necessary” cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Properties. Third parties serve cookies through our Websites for advertising, analytics and other purposes. This is described in more detail below.
            </p>
            <p>
              The specific types of first and third party cookies served through our Websites and the purposes they perform are described below (please note that the specific cookies served may vary depending on the specific Online Properties you visit):
              <br />
              {" Analytics and customization cookies:"}
            </p>
            <p>
              These cookies collect information that is used either in aggregate form to help us understand how our Website are being used or how effective our marketing campaigns are, or to help us customize our Websites for you.
            </p>
            <p>
              <strong>
                Who serves these cookies:
              </strong>
            </p>
            <p>
              Cookie provider: Google
            </p>
            <p>
              Website URL: https://www.google.com/analytics/#?modal_active=none
            </p>
            <p>
              How to refuse: To refuse these cookies, please follow the instructions below under the heading ” How can I control cookies? “.
            </p>
            <p>
              <strong>
                Social networking cookies:
              </strong>
            </p>
            <p>
              These cookies are used to enable you to share pages and content that you find interesting on our Websites through third party social networking and other websites. These cookies may also be used for advertising purposes too.
            </p>
            <p>
              <strong>
                Who serves these cookies:
              </strong>
            </p>
            <p>
              Cookie provider: Themefusion
            </p>
            <p>
              Website URL: https://theme-fusion.com/
            </p>
            <p>
              How to refuse: To refuse these cookies, please follow the instructions below under the heading “How can I control cookies?”.
            </p>
            <p>
              What about other tracking technologies, like web beacons?
            </p>
            <p>
              Cookies are not the only way to recognize or track visitors to a website. We may use other, similar technologies from time to time, like web beacons (sometimes called “tracking pixels” or “clear gifs”). These are tiny graphics files that contain a unique identifier that enable us to recognize when someone has visited our Websites or opened an e-mail that we have sent them. This allows us, for example, to monitor the traffic patterns of users from one page within our Websites to another, to deliver or communicate with cookies, to understand whether you have come to our Websites from an online advertisement displayed on a third-party website, to improve site performance, and to measure the success of e-mail marketing campaigns. In many instances, these technologies are reliant on cookies to function properly, and so declining cookies will impair their functioning.
            </p>
            <p>
              How can I control cookies?
            </p>
            <p>
              You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by clicking on the appropriate opt-out links provided in the cookie table above.
            </p>
            <p>
              You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted. As the means by which you can refuse cookies through your web browser controls vary from browser-to-browser, you should visit your browser’s help menu for more information.
            </p>
            <p>
              In addition, most advertising networks offer you a way to opt out of targeted advertising. If you would like to find out more information, please visit http://www.aboutads.info/choices/ or http://www.youronlinechoices.com.
            </p>
            <h2>
              How often will you update this Cookie Policy?
            </h2>
            <p>
              We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.
            </p>
            <p>
              The date at the top of this Cookie Policy indicates when it was last updated.
            </p>
            <p>
              Where can I get further information?
            </p>
            <p>
              {"If you have any questions about our use of cookies or other technologies, please email us at "}
              <a href="http://www.GEMM.ME" rel="noopener">
                www.GEMM.ME
              </a>
              {" or by post to:"}
            </p>
            <p>
              Global Emerging Market Manager
              <br />
              {" 500 Capitol Mall"}
              <br />
              {" Suite 2350"}
              <br />
              {" Sacramento, CA."}
            </p>
            <p>
              Telephone: 800 842.3511
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
