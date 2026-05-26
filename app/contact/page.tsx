import PageHero from '@/components/PageHero';
import ContactSection from '@/components/contact/ContactSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — VogueNest',
  description: "Get in touch with VogueNest. Visit our store, call us, or drop a message.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We'd Love to Hear From You"
        title="Contact Us"
        subtitle="Have a question, need styling advice, or want to place a bulk order? Our team is always ready to help."
        bgColor="bg-gradient-to-br from-[#E85D04] via-[#CC4D00] to-[#111111]"
        breadcrumb={['Home', 'Contact Us']}
      />
      <ContactSection />
    </>
  );
}
