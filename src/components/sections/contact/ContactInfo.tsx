import ContactDetails from "./ContactDetails";
import SocialLinks from "./SocialLinks";

export default function ContactInfo() {
  return (
    <div>
      <h3 className="mb-8 text-2xl font-semibold">
        Let&apos;s start a conversation
      </h3>

      <p className="mb-10 max-w-md leading-relaxed text-gray-500">
        I&apos;m open to full-stack development opportunities,
        freelance projects, consulting, and collaborations
        involving web development and DevOps.
      </p>

      <ContactDetails />

      <SocialLinks />
    </div>
  );
}