"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock3,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoveRight,
  Phone,
  Plus,
  Scissors,
  Sparkles,
  X
} from "lucide-react";
import { business, demoImages } from "@/config/business";
import { services } from "@/data/services";
import { faqs } from "@/data/faq";
import { galleryFilters, galleryItems } from "@/data/gallery";
import { makeGeneralEnquiryUrl, makeServiceEnquiryUrl, makeWhatsAppUrl } from "@/lib/whatsapp";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Bridal", href: "#bridal" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
];

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please share your name."),
  mobile: z.string().trim().regex(/^(?:\+91|91)?[6-9]\d{9}$/, "Enter a valid Indian mobile number."),
  category: z.string().min(1, "Choose a service category."),
  preferredService: z.string().min(1, "Choose the service you are enquiring about."),
  date: z.string().min(1, "Choose a preferred date.").refine((value) => value >= new Date().toISOString().slice(0, 10), "Choose today or a future date."),
  time: z.string().min(1, "Choose a preferred time."),
  message: z.string().max(500, "Keep your message under 500 characters.").optional()
});

type EnquiryForm = z.infer<typeof enquirySchema>;

function Logo() {
  return (
    <span className="logo-lockup">
      <img src="/images/kenoli/kenoli-logo.png" alt="Kenoli Beauty Lounge logo" className="logo-seal" />
    </span>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>;
}

function SectionTitle({ eyebrow, title, copy, light = false }: { eyebrow: string; title: React.ReactNode; copy?: string; light?: boolean }) {
  return (
    <div className={`section-title ${light ? "section-title--light" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  );
}

function WhatsAppButton({ href, children, variant = "solid", className = "" }: { href: string; children: React.ReactNode; variant?: "solid" | "outline" | "text"; className?: string }) {
  return (
    <a className={`button button--${variant} ${className}`} href={href} target="_blank" rel="noreferrer">
      <MessageCircle size={17} strokeWidth={1.6} aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [galleryFilter, setGalleryFilter] = useState<(typeof galleryFilters)[number]>("All");
  const [selectedImage, setSelectedImage] = useState<(typeof galleryItems)[number] | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("hair");
  const [submitted, setSubmitted] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean) as Element[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: [0, 0.1, 0.4] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleGallery = useMemo(() => galleryFilter === "All" ? galleryItems : galleryItems.filter((item) => item.category === galleryFilter), [galleryFilter]);
  const selectedServiceGroup = services.find((service) => service.id === selectedCategory) ?? services[0];

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<EnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { category: "", preferredService: "", name: "", mobile: "", date: "", time: "", message: "" }
  });
  const watchedCategory = watch("category");
  const formServiceGroup = services.find((service) => service.id === watchedCategory) ?? services[0];

  function scrollTo(href: string) {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onSubmit(values: EnquiryForm) {
    const message = `Hello ${business.name},\n\nI would like to enquire about an appointment.\n\nName: ${values.name}\nMobile: ${values.mobile}\nService category: ${values.category}\nPreferred service: ${values.preferredService}\nPreferred date: ${values.date}\nPreferred time: ${values.time}\nAdditional message: ${values.message || "—"}\n\nPlease confirm availability. Thank you!`;
    window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header ${activeSection !== "home" ? "site-header--scrolled" : ""}`}>
        <div className="container nav-inner">
          <a href="#home" aria-label="Kenoli Beauty Lounge home" onClick={() => scrollTo("#home")}><Logo /></a>
          <a className="nav-brand-name" href="#home" aria-label={business.name} onClick={(event) => { event.preventDefault(); scrollTo("#home"); }}>
            <span className="nav-brand-primary">Kenoli</span>
            <span className="nav-brand-secondary">Beauty Lounge</span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? "is-active" : ""} onClick={(event) => { event.preventDefault(); scrollTo(item.href); }}>{item.label}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-phone" href={business.phoneHref}><Phone size={15} /> {business.phone}</a>
            <a className="button button--gold button--small" href="#appointment" onClick={(event) => { event.preventDefault(); scrollTo("#appointment"); }}>Book appointment <ArrowUpRight size={15} /></a>
            <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        <div className={`mobile-drawer ${menuOpen ? "mobile-drawer--open" : ""}`}>
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => <a key={item.href} href={item.href} onClick={(event) => { event.preventDefault(); scrollTo(item.href); }}>{item.label}<ArrowUpRight size={15} /></a>)}
            <a className="button button--gold" href="#appointment" onClick={(event) => { event.preventDefault(); scrollTo("#appointment"); }}>Book an appointment <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(48,11,23,.94) 0%, rgba(92,16,37,.78) 43%, rgba(92,16,37,.12) 100%), url(${demoImages.hero})` }}>
        <div className="hero-grain" aria-hidden="true" />
        <div className="container hero-content" id="main-content">
          <div className="hero-copy reveal-up">
            <Eyebrow light>Welcome to Kenoli Beauty Lounge</Eyebrow>
            <h1>A new chapter<br /><em>in fashion</em> begins.</h1>
            <p>Personalised hair, skin, and makeup services, thoughtfully tailored to your style and occasion.</p>
            <div className="hero-actions">
              <a className="button button--gold" href="#appointment" onClick={(event) => { event.preventDefault(); scrollTo("#appointment"); }}>Book an appointment <ArrowUpRight size={17} /></a>
              <a className="text-link text-link--light" href="#services" onClick={(event) => { event.preventDefault(); scrollTo("#services"); }}>Explore services <MoveRight size={17} /></a>
            </div>
          </div>
          <div className="hero-meta reveal-up" aria-label="Business location">
            <span className="hero-rule" />
            <span>Thrissur · Kerala · India</span>
          </div>
        </div>
        <a className="scroll-cue" href="#about" onClick={(event) => { event.preventDefault(); scrollTo("#about"); }}><span>Scroll to discover</span><ArrowDown size={16} /></a>
      </section>

      <section id="about" className="section about-section">
        <div className="container about-grid">
          <div className="about-visual reveal-up">
            <div className="image-frame image-frame--tall"><img src={demoImages.interior} alt="Illustrative boutique salon interior in warm ivory and burgundy tones" loading="lazy" /></div>
            <div className="about-stamp"><span>Beauty</span><strong>for every</strong><span>version of you</span></div>
            <div className="about-caption"><span>01</span><span>Designed around you</span></div>
          </div>
          <div className="about-copy reveal-up">
            <SectionTitle eyebrow="The Kenoli feeling" title={<>Beauty,<br /><em>redefined.</em></>} copy="At Kenoli Beauty Lounge, beauty is more than appearance. It is an expression of individuality, confidence and elegance — a moment to return to yourself." />
            <p className="body-copy">Come as you are. Leave feeling unmistakably you. Our world of hair, skin and makeup begins with listening, then turns your own sense of style into something you can see, feel and carry with you.</p>
            <a className="text-link" href="#services" onClick={(event) => { event.preventDefault(); scrollTo("#services"); }}>Discover the services <MoveRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="container">
          <div className="services-intro">
            <SectionTitle eyebrow="Your beauty, your rhythm" title={<>The art of <em>feeling</em> like yourself.</>} copy="Choose a starting point, then tell us what you have in mind. Every appointment enquiry begins with a conversation." />
            <span className="section-index">02 / 06</span>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className={`service-card ${selectedCategory === service.id ? "service-card--active" : ""}`} key={service.id} onMouseEnter={() => setSelectedCategory(service.id)}>
                <div className="service-image"><img src={service.image} alt={service.alt} loading="lazy" /><span className="service-number">{service.number}</span></div>
                <div className="service-content">
                  <p className="service-kicker">{service.kicker}</p>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-footer"><a className="text-link" href={makeServiceEnquiryUrl(service.title)} target="_blank" rel="noreferrer">Enquire for pricing <ArrowUpRight size={16} /></a><span className="service-mark"><Sparkles size={16} /></span></div>
                </div>
              </article>
            ))}
          </div>
          <div className="service-detail-panel">
            <div><Eyebrow>{selectedServiceGroup.title} enquiries</Eyebrow><p>Select a direction below, or share a more specific request in the appointment form.</p></div>
            <div className="service-option-list">{selectedServiceGroup.options.map((option) => <a key={option} href={makeServiceEnquiryUrl(option)} target="_blank" rel="noreferrer"><span>{option}</span><ArrowUpRight size={15} /></a>)}</div>
          </div>
        </div>
      </section>

      <section id="bridal" className="bridal-section">
        <div className="bridal-image"><img src={demoImages.bridal} alt="Illustrative South Indian bridal beauty campaign image" loading="lazy" /></div>
        <div className="bridal-copy"><Eyebrow light>The bridal chapter</Eyebrow><h2>For your most<br /><em>beautiful moments.</em></h2><p>Celebrate the moments you will remember for years with makeup and hairstyling that complement your personality, your occasion, and your individual beauty.</p><div className="bridal-notes"><span><Check size={15} /> Bridal enquiry</span><span><Check size={15} /> Engagement enquiry</span><span><Check size={15} /> Reception enquiry</span></div><WhatsAppButton href={makeServiceEnquiryUrl("bridal makeup")}>Enquire about bridal makeup</WhatsAppButton><small>Illustrative demo photography · replace with approved Kenoli imagery before production</small></div>
      </section>

      <section className="section philosophy-section">
        <div className="container philosophy-grid">
          <div className="philosophy-heading"><Eyebrow>Why Kenoli</Eyebrow><h2>The details<br /><em>make the difference.</em></h2></div>
          <div className="philosophy-list">
            <div><span className="philosophy-icon"><Sparkles size={17} /></span><div><h3>Personalised, never pre-set</h3><p>A beauty experience shaped around your features, your plans, and your own sense of style.</p></div></div>
            <div><span className="philosophy-icon"><Scissors size={17} /></span><div><h3>Considered from first touch</h3><p>From the consultation to the final detail, every step is an opportunity to make you feel looked after.</p></div></div>
            <div><span className="philosophy-icon"><MessageCircle size={17} /></span><div><h3>A warm place to begin</h3><p>Tell us what you are imagining, even if you do not yet have the words. We will start there.</p></div></div>
            <div><span className="philosophy-icon"><Sparkles size={17} /></span><div><h3>Beauty for every occasion</h3><p>An ordinary day, an important evening, or the moment you have been waiting for — arrive as yourself.</p></div></div>
          </div>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="container">
          <div className="gallery-heading"><SectionTitle eyebrow="A visual moodboard" title={<>Beauty in <em>the making.</em></>} copy="A first look at the Kenoli world. These images are illustrative campaign visuals while approved business photography is being gathered." /><a className="text-link" href={business.instagram ?? makeGeneralEnquiryUrl()} target="_blank" rel="noreferrer">Follow the story <ArrowUpRight size={16} /></a></div>
          <div className="filter-row" role="group" aria-label="Filter gallery images">{galleryFilters.map((filter) => <button key={filter} className={galleryFilter === filter ? "is-active" : ""} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div>
          <div className="gallery-grid">{visibleGallery.map((item) => <button className={`gallery-item gallery-item--${item.size}`} key={item.id} onClick={() => setSelectedImage(item)} aria-label={`Open ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" /><span className="gallery-overlay"><span>{item.category}</span><strong>{item.title}</strong><ArrowUpRight size={17} /></span></button>)}</div>
        </div>
      </section>

      <section id="appointment" className="section appointment-section">
        <div className="container appointment-grid">
          <div className="appointment-intro"><Eyebrow>Start a conversation</Eyebrow><h2>Make room for<br /><em>your next chapter.</em></h2><p>Share a few details and we will prepare a WhatsApp enquiry for you. The salon will reply to confirm availability, timing, and service details.</p><div className="appointment-aside"><span className="aside-number">03</span><span>Appointment enquiries are subject to confirmation.</span></div></div>
          <form className="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-heading">
              <div className="form-heading-copy">
                <span className="form-kicker">Appointment enquiry</span>
                <h3>Let&apos;s plan your visit.</h3>
                <p>Choose a service and time. We&apos;ll confirm on WhatsApp.</p>
              </div>
              <span className="form-required-note"><span aria-hidden="true">*</span> Required</span>
            </div>
            <div className="form-grid">
              <div className="form-group-heading form-full">
                <h4>Your details</h4>
                <p>Where should the salon reach you?</p>
              </div>
              <label className="form-mobile-pair form-mobile-personal">Full name *<input {...register("name")} placeholder="Your name" autoComplete="name" />{errors.name && <small>{errors.name.message}</small>}</label>
              <label className="form-mobile-pair form-mobile-personal">Mobile number *<input {...register("mobile")} placeholder="+91 00000 00000" inputMode="tel" autoComplete="tel" />{errors.mobile && <small>{errors.mobile.message}</small>}</label>
              <div className="form-group-heading form-full">
                <h4>Visit preferences</h4>
                <p>Choose your service and a preferred date and time.</p>
              </div>
              <label>Service category *<select {...register("category")}><option value="">Choose a category</option>{services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}</select>{errors.category && <small>{errors.category.message}</small>}</label>
              <label>Preferred service *<select {...register("preferredService")}><option value="">Choose a direction</option>{formServiceGroup.options.map((option) => <option key={option} value={option}>{option}</option>)}</select>{errors.preferredService && <small>{errors.preferredService.message}</small>}</label>
              <label className="form-mobile-pair">Preferred date *<input {...register("date")} type="date" min={today} />{errors.date && <small>{errors.date.message}</small>}</label>
              <label className="form-mobile-pair">Preferred time *<input {...register("time")} type="time" />{errors.time && <small>{errors.time.message}</small>}</label>
              <div className="form-group-heading form-full">
                <h4>A note for the team</h4>
                <p>Optional</p>
              </div>
              <label className="form-full">Message<textarea {...register("message")} placeholder="Any details you&apos;d like us to know?" rows={3} />{errors.message && <small>{errors.message.message}</small>}</label>
            </div>
            <div className="form-submit"><button className="button button--solid" type="submit" disabled={isSubmitting}><MessageCircle size={17} /> Continue on WhatsApp <ArrowUpRight size={16} /></button>{submitted ? <p className="success-message"><Check size={15} /> Your enquiry is ready to send. Kenoli will confirm availability.</p> : <p className="privacy-note">Your details are used only to compose this WhatsApp message. Nothing is stored on this website.</p>}</div>
          </form>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container contact-grid">
          <div><SectionTitle eyebrow="Find your way here" title={<>A little more<br /><em>beautifully.</em></>} copy="Kenoli Beauty Lounge is in Thrissur, Kerala. The complete address, hours, email, and verified map pin will be added after owner confirmation." /><WhatsAppButton href={makeGeneralEnquiryUrl()} variant="outline">Message on WhatsApp</WhatsAppButton></div>
          <div className="contact-card"><div className="contact-line"><span className="contact-icon"><Phone size={16} /></span><div><small>Call or WhatsApp</small><a href={business.phoneHref}>{business.phone}</a></div></div><div className="contact-line"><span className="contact-icon"><MapPin size={16} /></span><div><small>Location</small><strong>{business.location}</strong><em>Complete address pending confirmation</em></div></div><div className="contact-line"><span className="contact-icon"><Clock3 size={16} /></span><div><small>Hours</small><strong>To be confirmed</strong><em>We are preparing the official hours</em></div></div><div className="contact-line"><span className="contact-icon"><Instagram size={16} /></span><div><small>Instagram</small><a href={business.instagram} target="_blank" rel="noreferrer">@kenoli_beautylounge</a><em>Follow Kenoli for salon updates</em></div></div></div>
        </div>
      </section>

      <section className="section faq-section"><div className="container faq-grid"><div><Eyebrow>Good to know</Eyebrow><h2>Your questions,<br /><em>answered.</em></h2><p>We keep the important details clear. If you need something more specific, WhatsApp is the fastest way to reach the salon.</p></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "faq-item--open" : ""}`} key={faq.question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{faq.question}</span>{openFaq === index ? <X size={17} /> : <Plus size={17} />}</button>{openFaq === index && <div className="faq-answer"><p>{faq.answer}</p></div>}</div>)}</div></div></section>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><Logo /><p>A new chapter in fashion begins.<br />Beauty, considered around you.</p><WhatsAppButton href={makeGeneralEnquiryUrl()} variant="text">Start a conversation</WhatsAppButton></div><div className="footer-column"><Eyebrow light>Explore</Eyebrow>{navItems.slice(0, 5).map((item) => <a key={item.href} href={item.href} onClick={(event) => { event.preventDefault(); scrollTo(item.href); }}>{item.label}</a>)}</div><div className="footer-column"><Eyebrow light>Services</Eyebrow><a href="#services">Hair</a><a href="#services">Skin</a><a href="#services">Makeup</a><a href="#bridal">Bridal enquiries</a></div><div className="footer-column"><Eyebrow light>Contact</Eyebrow><a href={business.phoneHref}>{business.phone}</a><span>{business.location}</span><span>Address · hours · socials<br />to be confirmed</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><span>Illustrative demo · Owner approval required before publication</span><span>Privacy information</span></div></footer>

      <a className="floating-whatsapp" href={makeGeneralEnquiryUrl()} target="_blank" rel="noreferrer" aria-label="WhatsApp Kenoli Beauty Lounge"><MessageCircle size={22} /><span>WhatsApp us</span></a>
      {selectedImage ? <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedImage.title} onClick={() => setSelectedImage(null)}><button className="lightbox-close" aria-label="Close image" onClick={() => setSelectedImage(null)}><X /></button><div className="lightbox-inner" onClick={(event) => event.stopPropagation()}><img src={selectedImage.image} alt={selectedImage.alt} /><div><span>{selectedImage.category}</span><strong>{selectedImage.title}</strong></div></div></div> : null}
    </main>
  );
}
