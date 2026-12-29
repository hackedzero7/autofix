import Link from "next/link"

import ContentPage, { ContactDetails, contentPageMetadata } from "@/components/content-page"

export const metadata = contentPageMetadata(
  "About Us",
  "Meet Pro Auto Care, a mobile car service in Abu Dhabi offering battery replacement, AC repair, maintenance and 24/7 emergency help where you are.",
  "/about",
)

export default function AboutPage() {
  return (
    <ContentPage
      title="About Pro Auto Care"
      intro="Pro Auto Care is a mobile car battery and auto service business in Abu Dhabi. When your car will not start or needs attention, our technicians come to your home, workplace or roadside location."
    >
      <h2>Car care that comes to you</h2>
      <p>
        A flat battery rarely happens at a convenient time or place. That is why our work is built around mobile service.
        Tell us where you are and what the car is doing, and we will advise you on the next step and send help. Many
        common jobs can be completed on the spot, so you may not need to arrange a trip to a garage.
      </p>

      <h2>Experience with Abu Dhabi conditions</h2>
      <p>
        High summer temperatures are hard on vehicles. Heat shortens battery life, and long drives and heavy traffic put
        extra demand on the AC, engine oil and brakes. Our experienced technicians work with these conditions every day.
        They test before they replace, and explain what they find in plain language.
      </p>

      <h2>What we do</h2>
      <ul>
        <li>
          <strong>Car battery replacement:</strong> testing, supply and fitting of a battery suited to your vehicle
        </li>
        <li>
          <strong>Jumpstart service:</strong> help when your battery is flat and you need to get moving
        </li>
        <li>
          <strong>AC repair:</strong> diagnosis and repair when your car is not cooling as it should
        </li>
        <li>
          <strong>Oil changes and brake pads:</strong> routine maintenance for reliability and safety
        </li>
        <li>
          <strong>Car inspection and detailing:</strong> checks on your car’s condition, and care for how it looks
        </li>
        <li>
          <strong>Emergency recovery:</strong> support when your vehicle cannot safely be driven
        </li>
      </ul>

      <h2>Our commitment to quality</h2>
      <ul>
        <li>
          <strong>Genuine products:</strong> we supply genuine batteries from recognised brands, with the warranty terms
          stated on your paperwork
        </li>
        <li>
          <strong>Clear pricing:</strong> we confirm the cost with you before work begins
        </li>
        <li>
          <strong>Honest advice:</strong> if your battery is still healthy or a repair can wait, we will tell you
        </li>
        <li>
          <strong>24/7 emergency support:</strong> you can call us at any hour, any day of the week
        </li>
      </ul>

      <h2>Talk to us</h2>
      <p>
        For urgent help, calling is the fastest way to reach us. For anything else, send a{" "}
        <Link href="/#contact">service request</Link> or read the car care advice on our <Link href="/blog">blog</Link>.
      </p>
      <ContactDetails />
    </ContentPage>
  )
}
