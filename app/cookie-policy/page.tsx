import Link from "next/link"

import ContentPage, { ContactDetails, ExternalLink, contentPageMetadata } from "@/components/content-page"

export const metadata = contentPageMetadata(
  "Cookie Policy",
  "What cookies are used on the Pro Auto Care website, what Google advertising cookies do, and how to block, delete or opt out of them.",
  "/cookie-policy",
)

export default function CookiePolicyPage() {
  return (
    <ContentPage
      title="Cookie Policy"
      effectiveDate="30 December 2026"
      intro="This policy explains how cookies are used on www.proautocare.co and how you can control them. It should be read together with our Privacy Policy."
    >
      <h2>What are cookies?</h2>
      <p>
        Cookies are small text files that a website stores on your phone, tablet or computer. Some are needed for a
        website to work. Others remember preferences, measure visits or help show relevant ads. First-party cookies are
        set by the website you are visiting, and third-party cookies are set by another company, such as Google.
      </p>

      <h2>Cookies used on this website</h2>
      <h3>Essential cookies</h3>
      <p>
        We use a secure login cookie for staff who manage this website. It is not set for ordinary visitors. You do not
        need an account or a login cookie to read our pages or request a service.
      </p>
      <h3>Advertising cookies</h3>
      <p>
        When ads are shown through Google AdSense, Google and other third-party vendors may use cookies to serve ads
        based on your prior visits to this website or other websites. These cookies also help limit how often you see an
        ad, measure how ads perform, and detect fraud. Their names and lifetimes are set by Google and may change. You
        can find current details on{" "}
        <ExternalLink href="https://policies.google.com/technologies/cookies">
          Google’s page about how it uses cookies
        </ExternalLink>
        .
      </p>
      <h3>Analytics cookies</h3>
      <p>
        We do not currently use analytics cookies. If we add an analytics service, we will update this policy.
      </p>

      <h2>How to control cookies</h2>
      <h3>In your browser</h3>
      <p>You can block or delete cookies in your browser settings. These guides explain how:</p>
      <ul>
        <li>
          <ExternalLink href="https://support.google.com/chrome/answer/95647">Google Chrome</ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac">
            Safari on Mac
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox">
            Mozilla Firefox
          </ExternalLink>
        </li>
      </ul>
      <p>
        Our website will still work if you block cookies. You will need to change the settings separately on each browser
        and device you use.
      </p>
      <h3>For personalised ads</h3>
      <ul>
        <li>
          Manage or turn off personalised Google ads in{" "}
          <ExternalLink href="https://adssettings.google.com">Google Ads Settings</ExternalLink>.
        </li>
        <li>
          Opt out of personalised ads from participating companies at{" "}
          <ExternalLink href="https://www.aboutads.info">www.aboutads.info</ExternalLink>.
        </li>
      </ul>
      <p>
        Where the law requires your consent for advertising cookies, you will be asked for it before they are used.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update this policy when the cookies on our website change. For more about how we handle personal data, read
        our <Link href="/privacy-policy">Privacy Policy</Link>. If you have a question about cookies, contact us:
      </p>
      <ContactDetails />
    </ContentPage>
  )
}
