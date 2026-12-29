import Link from "next/link"

import ContentPage, { ContactDetails, ExternalLink, contentPageMetadata } from "@/components/content-page"

export const metadata = contentPageMetadata(
  "Privacy Policy",
  "How Pro Auto Care in Abu Dhabi collects, uses and protects your information, including how Google advertising cookies work and how to opt out.",
  "/privacy-policy",
)

export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      title="Privacy Policy"
      effectiveDate="30 December 2026"
      intro="Pro Auto Care is a mobile car battery and auto service business in Abu Dhabi. This policy explains what information we collect through www.proautocare.co, why we need it, and the choices you have."
    >
      <h2>1. Information we collect</h2>
      <h3>Information you give us</h3>
      <p>When you send a service request through our website, we ask for:</p>
      <ul>
        <li>Your full name</li>
        <li>Your phone number and email address</li>
        <li>The service you need and your location</li>
        <li>Your message, such as your vehicle details or a description of the problem</li>
      </ul>
      <p>
        If you call, email or message us on WhatsApp, we receive your contact details and whatever you choose to tell
        us. Please do not send card numbers, passwords or copies of identity documents through the website form.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        Like most websites, ours receives basic technical information when you visit. This can include your IP address,
        browser and device type, the pages requested, and the date and time. Cookies and similar technologies may also
        collect information, as described in sections 3 and 4.
      </p>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To reply to your enquiry, give you a quote and arrange your service</li>
        <li>To find your vehicle and contact you about arrival times</li>
        <li>To send you a confirmation of your request by email</li>
        <li>To handle warranty claims, complaints and follow-up questions</li>
        <li>To keep the website secure and working properly</li>
        <li>To show advertising that helps support the website</li>
        <li>To meet our legal, tax and accounting obligations</li>
      </ul>

      <h2>3. Google advertising and third-party cookies</h2>
      <p>This website shows, or may show, advertisements through Google AdSense. You should know that:</p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or
          other websites.
        </li>
        <li>
          Google’s use of advertising cookies enables Google and its partners to serve ads to you based on your visits to
          this site and/or other sites on the Internet.
        </li>
        <li>
          Third parties may place and read cookies on your browser, or use web beacons, IP addresses and similar
          identifiers to collect information as a result of ads being served on this website.
        </li>
      </ul>
      <p>
        We do not control the cookies set by Google or other vendors. To learn more, read{" "}
        <ExternalLink href="https://policies.google.com/technologies/partner-sites">
          how Google uses information from sites or apps that use its services
        </ExternalLink>
        .
      </p>
      <h3>How to opt out of personalised advertising</h3>
      <ul>
        <li>
          Turn off personalised ads from Google in{" "}
          <ExternalLink href="https://adssettings.google.com">Google Ads Settings</ExternalLink>.
        </li>
        <li>
          Opt out of some third-party vendors’ use of cookies for personalised advertising at{" "}
          <ExternalLink href="https://www.aboutads.info">www.aboutads.info</ExternalLink>.
        </li>
      </ul>
      <p>
        If you opt out, you may still see ads, but they will not be personalised by the companies you opted out of.
        Where the law requires your consent for advertising cookies, you will be asked for it before they are used.
      </p>

      <h2>4. Cookies and your browser settings</h2>
      <p>
        Cookies are small text files stored on your device. You can view, delete or block them at any time in your
        browser settings. Blocking cookies will not stop you from reading our website or requesting a service. Our{" "}
        <Link href="/cookie-policy">Cookie Policy</Link> lists the types of cookies involved and explains how to control
        them.
      </p>

      <h2>5. Who we share information with</h2>
      <p>
        <strong>We are a local service business and we do not sell your personal data.</strong> We share information
        only when needed with:
      </p>
      <ul>
        <li>Technicians or recovery operators who need your details to carry out your service</li>
        <li>
          Companies that provide our website hosting, email and messaging. Requests sent through our form are delivered
          to us by Gmail, a Google service.
        </li>
        <li>Advertising vendors such as Google, which collect information through cookies as described in section 3</li>
        <li>Battery or parts suppliers, where needed to process a warranty claim</li>
        <li>Government authorities, courts or advisers, where the law requires it or to protect legal rights</li>
      </ul>
      <p>We do not give the details you enter in our service request form to advertisers.</p>
      <p>
        Some of these providers, including Google, may process information outside the United Arab Emirates.
      </p>

      <h2>6. How long we keep information</h2>
      <p>
        We keep your information only for as long as we need it to respond to you, provide the service, support any
        warranty, and meet legal or accounting requirements. You can ask us to delete it sooner, and we will do so unless
        we are required to keep it.
      </p>

      <h2>7. How we protect information</h2>
      <p>
        We take reasonable steps to protect your information and limit access to people who need it for their work. No
        website, email or messaging service is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Subject to applicable law, including UAE data protection law, you may ask us to confirm what personal data we
        hold about you, give you a copy, correct it, delete it, or stop using it for a particular purpose. Contact us
        using the details below. We may need to confirm your identity first.
      </p>

      <h2>9. Children’s privacy</h2>
      <p>
        Our services are intended for vehicle owners and drivers. We do not knowingly collect personal data from
        children. If you believe a child has sent us information, please contact us and we will delete it.
      </p>

      <h2>10. Links to other websites</h2>
      <p>
        Our website contains links to other services, such as WhatsApp, and may show images or ads supplied by third
        parties. Those companies have their own privacy policies, and we are not responsible for how they handle your
        information.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We may update this policy when our services, website or legal obligations change. The latest version will always
        be on this page with its effective date.
      </p>

      <h2>12. Contact us about privacy</h2>
      <p>For privacy questions or requests, contact Pro Auto Care:</p>
      <ContactDetails />
    </ContentPage>
  )
}
