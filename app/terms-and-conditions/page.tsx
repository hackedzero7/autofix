import Link from "next/link"

import ContentPage, { ContactDetails, contentPageMetadata } from "@/components/content-page"

export const metadata = contentPageMetadata(
  "Terms and Conditions",
  "Terms for using the Pro Auto Care website and booking mobile car services in Abu Dhabi, covering quotes, payment, cancellation, warranty and liability.",
  "/terms-and-conditions",
)

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms and Conditions"
      effectiveDate="30 December 2026"
      intro="These terms apply when you use www.proautocare.co or book a service with Pro Auto Care in Abu Dhabi. By using the website or confirming a booking, you agree to them."
    >
      <h2>1. Purpose of this website</h2>
      <p>
        This website is for information and booking purposes. It describes our services and lets you request a visit.
        Blog articles and service descriptions are general guidance and do not replace an inspection of your vehicle by a
        qualified technician.
      </p>

      <h2>2. Our services</h2>
      <p>
        We provide mobile and on-site vehicle services in Abu Dhabi, including car battery replacement, jumpstarts, AC
        repair, oil changes, brake pad replacement, car inspection, detailing and emergency recovery. Availability
        depends on your location, your vehicle, and the parts and technicians available at the time.
      </p>

      <h2>3. Bookings and quotes</h2>
      <ul>
        <li>
          Sending a form, email or WhatsApp message is a request, not a confirmed booking. A booking is confirmed when we
          agree the service with you directly.
        </li>
        <li>
          Please give us accurate details about your location, vehicle and the problem. Incorrect details can cause
          delays or change the price.
        </li>
        <li>
          Quotes given before we see the vehicle are estimates. If an inspection shows that different or extra work is
          needed, we will explain the cost and get your approval before continuing.
        </li>
        <li>
          Arrival times are estimates. Traffic, weather, access restrictions and high demand can affect them.
        </li>
      </ul>

      <h2>4. Mobile service limitations</h2>
      <p>For a mobile service to go ahead, you are responsible for making sure that:</p>
      <ul>
        <li>You own the vehicle or have the owner’s permission to have it serviced</li>
        <li>The vehicle is in a safe and legal place that our technician can reach</li>
        <li>Any building, parking or gate access has been arranged</li>
        <li>You, or an adult you have authorised, can hand over the keys and approve the work</li>
        <li>Valuables have been removed from the vehicle</li>
      </ul>
      <p>
        Some repairs need workshop equipment and cannot be done at the roadside. Our technician may decline or stop work
        if the location, weather or condition of the vehicle makes it unsafe. In that case we will explain the options
        available, which may include recovery to a workshop.
      </p>

      <h2>5. Prices and payment</h2>
      <ul>
        <li>Prices are in UAE dirhams (AED). We will confirm the price and any applicable VAT before starting work.</li>
        <li>
          Payment is due when the service is completed, unless we agree otherwise with you. Accepted payment methods are
          confirmed when you book.
        </li>
        <li>If a part must be specially ordered, we may ask for a deposit and will tell you before you commit.</li>
      </ul>

      <h2>6. Cancellation and rescheduling</h2>
      <p>
        You can cancel or reschedule by calling us as early as possible. There is no cancellation charge unless we told
        you about one when you booked, for example for a specially ordered part or a technician or recovery vehicle that
        has already been sent. We may need to reschedule because of safety, weather, parts availability or events outside
        our control. If we cancel, we will refund any amount you paid for work or parts not provided.
      </p>

      <h2>7. Warranty on batteries and parts</h2>
      <ul>
        <li>
          Batteries and parts may be covered by a manufacturer’s or supplier’s warranty. The period and conditions depend
          on the product and are the ones stated on your invoice or warranty card.
        </li>
        <li>Keep your invoice or warranty card, as you will need it to make a claim.</li>
        <li>
          A warranty does not normally cover accident damage, misuse, incorrect installation or changes by others, normal
          wear, or failure caused by a separate fault in the vehicle, such as a faulty alternator or an electrical drain.
        </li>
        <li>
          If you have a problem with our work, contact us promptly and give us a reasonable opportunity to inspect it.
        </li>
      </ul>
      <p>Nothing in this section reduces the rights you have under UAE consumer protection law.</p>

      <h2>8. Our liability</h2>
      <p>We will carry out our services with reasonable care and skill. To the extent permitted by UAE law:</p>
      <ul>
        <li>
          We are not responsible for faults that existed before our visit, or for problems caused by advice you chose not
          to follow
        </li>
        <li>
          We are not responsible for delays or failures caused by events outside our reasonable control
        </li>
        <li>
          We are not responsible for indirect losses, such as missed appointments or loss of business
        </li>
        <li>
          Our total liability for a service is limited to the amount you paid for that service
        </li>
      </ul>
      <p>
        These limits do not apply to fraud, gross negligence, death or personal injury caused by our fault, or any other
        liability that cannot be limited by law.
      </p>

      <h2>9. Using the website</h2>
      <p>
        Please do not submit false requests, attempt to access restricted areas, or interfere with how the website works.
        We try to keep information accurate and up to date, but we do not guarantee that the website will always be
        available or free of errors. Website text and design may not be copied for commercial use without our permission.
        Brand names and logos belong to their respective owners.
      </p>

      <h2>10. Advertising and external links</h2>
      <p>
        The website may show third-party advertisements, including ads served by Google, and links to other websites. We
        do not control or endorse the products, services or content they offer.
      </p>

      <h2>11. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/cookie-policy">Cookie Policy</Link>{" "}
        explain how we handle personal data and cookies.
      </p>

      <h2>12. Governing law and changes</h2>
      <p>
        These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Abu Dhabi. If you
        have a complaint, please contact us first so we can try to resolve it. Disputes that cannot be settled are
        subject to the courts of Abu Dhabi. We may update these terms, and the version on this page when you book will
        apply to that booking.
      </p>

      <h2>13. Contact us</h2>
      <ContactDetails />
    </ContentPage>
  )
}
