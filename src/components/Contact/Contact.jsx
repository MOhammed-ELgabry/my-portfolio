import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32"
    >
      <Container>

        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's Work Together"
          subtitle="I'm currently available for Frontend React opportunities and freelance projects."
        />

        <div className="mt-12 md:mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <ContactInfo />
          <ContactForm />
        </div>

      </Container>
    </section>
  );
}