import { useEffect, useMemo, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { siteData } from './data/siteData.js';

const Icon = ({ name, size = 24 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  const icons = {
    arrow: (
      <svg {...common}><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
    ),
    chevron: (
      <svg {...common}><path d="m6 9 6 6 6-6"/></svg>
    ),
    wave: (
      <svg {...common}><path d="M3 12h2l2-7 4 14 3-10 2 6 2-3h3"/></svg>
    ),
    mic: (
      <svg {...common}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5"/><path d="M8 22h8"/></svg>
    ),
    speaker: (
      <svg {...common}><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="8" r="2"/><circle cx="12" cy="16" r="4"/></svg>
    ),
    spark: (
      <svg {...common}><path d="m12 3-1.4 4.1L6.5 8.5l4.1 1.4L12 14l1.4-4.1 4.1-1.4-4.1-1.4L12 3Z"/><path d="m5 14-.8 2.2L2 17l2.2.8L5 20l.8-2.2L8 17l-2.2-.8L5 14Z"/><path d="m19 14-.8 2.2L16 17l2.2.8L19 20l.8-2.2L22 17l-2.2-.8L19 14Z"/></svg>
    ),
    layers: (
      <svg {...common}><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>
    ),
    calendar: (
      <svg {...common}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>
    ),
    play: (
      <svg {...common}><path d="m9 7 8 5-8 5V7Z"/></svg>
    ),
    close: (
      <svg {...common}><path d="M6 6l12 12M18 6 6 18"/></svg>
    ),
    menu: (
      <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    ),
    check: (
      <svg {...common}><path d="m5 12 4 4L19 6"/></svg>
    ),
    mail: (
      <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
    ),
    phone: (
      <svg {...common}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>
    ),
    location: (
      <svg {...common}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
    ),
    copy: (
      <svg {...common}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
    ),
    mixer: (
      <svg {...common}><path d="M4 4v16M10 4v16M16 4v16M22 4v16"/><path d="M2 8h4M8 14h4M14 7h4M20 16h4"/></svg>
    ),
    case: (
      <svg {...common}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18M9 12v2M15 12v2"/></svg>
    ),
    studio: (
      <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M5 8a7 7 0 0 0 14 0M12 15v6M8 21h8"/></svg>
    ),
    light: (
      <svg {...common}><path d="M9 2h6l2 7-5 4-5-4 2-7Z"/><path d="M12 13v9M8 22h8"/><path d="M4 10 2 8M20 10l2-2M4 16H1M20 16h3"/></svg>
    ),
    wall: (
      <svg {...common}><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M7 4v14M12 4v14M17 4v14M2 9h20M2 14h20M9 22h6M12 18v4"/></svg>
    ),
    headphones: (
      <svg {...common}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/></svg>
    ),
  };

  return icons[name] ?? icons.wave;
};

const SectionHeading = ({ eyebrow, title, copy, align = 'left' }) => (
  <div className={`section-heading section-heading--${align} reveal`}>
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>
);

function SoundCanvas() {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event) => {
      pointer.current = {
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      };
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);
      const bars = Math.max(30, Math.floor(width / 18));
      const gap = width / bars;
      const baseline = height * 0.55;
      const amplitude = 24 + pointer.current.y * 48;

      for (let i = 0; i < bars; i += 1) {
        const x = i * gap + gap / 2;
        const phase = time * 0.0018 + i * 0.42;
        const envelope = 0.45 + 0.55 * Math.sin((i / bars) * Math.PI);
        const motion = Math.abs(Math.sin(phase) + 0.5 * Math.sin(phase * 0.67 + 2));
        const proximity = 1 - Math.min(1, Math.abs(i / bars - pointer.current.x) * 2.1);
        const barHeight = 8 + (motion * amplitude + proximity * 28) * envelope;
        const alpha = 0.15 + motion * 0.28 + proximity * 0.16;

        const gradient = ctx.createLinearGradient(0, baseline - barHeight, 0, baseline + barHeight);
        gradient.addColorStop(0, `rgba(255, 231, 171, ${alpha})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${alpha + 0.08})`);
        gradient.addColorStop(1, `rgba(210, 158, 65, ${alpha * 0.5})`);
        ctx.fillStyle = gradient;
        ctx.fillRect(x, baseline - barHeight, Math.max(2, gap * 0.22), barHeight * 2);
      }

      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="sound-canvas" aria-hidden="true" />;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = [...document.querySelectorAll('main section[id]')];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: [0.05, 0.2, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const navigate = () => setOpen(false);

  return (
    <header className={`nav-shell ${scrolled ? 'nav-shell--scrolled' : ''} ${open ? 'nav-shell--open' : ''}`}>
      <a className="nav-brand" href="#home" aria-label="IPSY Productions home" onClick={navigate}>
        <img src={siteData.brand.logo} alt="IPSY Productions" />
        <span>
          <strong>{siteData.brand.shortName}</strong>
          <small>Productions</small>
        </span>
      </a>

      <nav className={`nav-links ${open ? 'nav-links--open' : ''}`} aria-label="Primary navigation">
        {siteData.navigation.map((item) => {
          const id = item.href.replace('#', '');
          return (
            <a
              key={item.href}
              href={item.href}
              className={active === id ? 'active' : ''}
              onClick={navigate}
            >
              {item.label}
            </a>
          );
        })}
        <a className="button button--small button--gold mobile-book" href="#contact" onClick={navigate}>
          Request a quote
        </a>
      </nav>

      <a className="button button--small button--outline desktop-book" href="#contact">
        Request a quote <Icon name="arrow" size={16} />
      </a>

      <button
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <SoundCanvas />
      <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />

      <div className="hero-content page-width">
        <div className="hero-copy">
          <div className="status-pill reveal">
            <span className="status-dot" /> Now booking production dates
          </div>
          <h1 className="reveal">
            Premium sound.
            <br /><em>Powerful production.</em>
          </h1>
          <p className="hero-lead reveal">{siteData.brand.subheading}</p>
          <div className="hero-actions reveal">
            <a className="button button--gold" href="#contact">
              Request a quote <Icon name="arrow" size={18} />
            </a>
            <a className="button button--ghost" href="#capabilities">
              Explore capabilities <Icon name="play" size={18} />
            </a>
          </div>
          <div className="hero-mini-meta reveal">
            <span>Engineering</span><i />
            <span>Rentals</span><i />
            <span>Studio</span><i />
            <span>Lighting</span><i />
            <span>LED Walls</span>
          </div>
        </div>

        <div className="hero-mark reveal" aria-label="IPSY Productions logo">
          <div className="hero-mark__pulse hero-mark__pulse--one" />
          <div className="hero-mark__pulse hero-mark__pulse--two" />
          <div className="hero-mark__disc">
            <img src={siteData.brand.logo} alt="IPSY Productions logo" />
          </div>
          <div className="now-playing">
            <span className="mini-bars" aria-hidden="true"><i /><i /><i /><i /></span>
            <span><small>Now playing</small>{siteData.brand.tagline}</span>
          </div>
        </div>
      </div>

      <div className="genre-marquee" aria-label="Event specialties">
        <div className="genre-marquee__track">
          {[...siteData.eventTypes, ...siteData.eventTypes].map((type, index) => (
            <span key={`${type}-${index}`}><b>✦</b>{type}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-strip" aria-label="Production highlights">
      <div className="page-width stats-grid">
        {siteData.stats.map((stat) => (
          <div className="stat reveal" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
        <div className="stat stat--signal reveal" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, index) => <i key={index} />)}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section section--light" id="services">
      <div className="page-width">
        <SectionHeading
          eyebrow="Professional production services"
          title="Audio, lighting, and visuals engineered to perform."
          copy="Book one service or combine sound, studio, equipment, lighting, and LED video into a complete technical-production package."
        />
        <div className="service-grid">
          {siteData.services.map((service, index) => (
            <article className="service-card reveal" key={service.title} style={{ '--delay': `${index * 60}ms` }}>
              <div className="service-card__top">
                <div className="icon-tile"><Icon name={service.icon} /></div>
                <span className="service-number">0{index + 1}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tag-row">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="service-card__line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="section section--dark overflow-hidden" id="capabilities">
      <div className="page-width">
        <SectionHeading
          eyebrow="Built for every production environment"
          title="From studio sessions to full-scale live production."
          copy="Flexible systems, professional gear, and technical support tailored to the space, audience, content, and production goals."
        />
        <div className="experience-grid">
          {siteData.capabilities.map((experience, index) => (
            <article className={`experience-card ${experience.className} reveal`} key={experience.title}>
              <div className="experience-card__visual" aria-hidden="true">
                <span className="ring ring--1" />
                <span className="ring ring--2" />
                <span className="ring ring--3" />
                <span className="experience-wave">
                  {Array.from({ length: 24 }).map((_, bar) => (
                    <i key={bar} style={{ '--h': `${20 + ((bar * 17 + index * 11) % 65)}%` }} />
                  ))}
                </span>
                <strong>{String(index + 1).padStart(2, '0')}</strong>
              </div>
              <div className="experience-card__copy">
                <span>{experience.eyebrow}</span>
                <h3>{experience.title}</h3>
                <p>{experience.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section section--cream" id="pricing">
      <div className="page-width">
        <SectionHeading
          eyebrow="Professional production packages"
          title="Start with the right foundation. Build from there."
          copy="Choose a package based on your event type and recommended guest coverage, then customize it with staging, video, or additional production services."
          align="center"
        />
        <div className="pricing-grid">
          {siteData.packages.map((item) => (
            <article className={`price-card reveal ${item.featured ? 'price-card--featured' : ''}`} key={item.name}>
              {item.featured && <div className="popular-label">Most popular package</div>}
              <span className="price-kicker">{item.kicker}</span>
              <h3>{item.name}</h3>
              <div className="price">{item.price}</div>
              <p>{item.description}</p>
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}><Icon name="check" size={17} />{feature}</li>
                ))}
              </ul>
              <a
                className={`button ${item.featured ? 'button--gold' : 'button--dark'}`}
                href="#contact"
                onClick={() => window.dispatchEvent(new CustomEvent('ipsy:select-service', { detail: item.name }))}
              >
                Request this package <Icon name="arrow" size={17} />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note reveal">
          Starting prices and recommended coverage may vary based on venue layout, access, outdoor conditions, stage placement, event duration, travel, and production requirements.
        </p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section section--light process-section" id="services">
      <div className="page-width">
        <SectionHeading
          eyebrow="The IPSY production process"
          title="We make it simple."
        />
        <div className="process-grid">
          {siteData.process.map((step) => (
            <article className="process-card reveal" key={step.number}>
              <div className="process-card__number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section section--dark" id="about">
      <div className="page-width about-grid">
        <a
          className="about-visual reveal"
          href="https://www.instagram.com/ipsy_productions/"
          target="_blank"
          rel="noreferrer"
          aria-label="View IPSY Productions work on Instagram"
        >
          <div className="about-disc">
            <img src={siteData.brand.logo} alt="IPSY Productions" />
          </div>
          <div className="about-instagram">
            <span>View our work</span>
            <strong>@ipsy_productions <Icon name="arrow" size={16} /></strong>
          </div>
        </a>
        <div className="about-copy">
          <SectionHeading eyebrow={siteData.about.eyebrow} title={siteData.about.heading} />
          {siteData.about.paragraphs.map((paragraph) => <p className="reveal" key={paragraph}>{paragraph}</p>)}
          <div className="value-row reveal">
            {siteData.about.values.map((value) => <span key={value}>{value}</span>)}
          </div>
          <a className="text-link reveal" href="#contact">Discuss your production <Icon name="arrow" size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = siteData.testimonials[active];

  return (
    <section className="section section--ink testimonial-section">
      <div className="page-width testimonial-shell reveal">
        <div className="quote-mark">“</div>
        <div className="testimonial-copy">
          <p>{testimonial.quote}</p>
          <div>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.event}</span>
          </div>
        </div>
        <div className="testimonial-controls" aria-label="Testimonial selector">
          {siteData.testimonials.map((item, index) => (
            <button
              key={item.event}
              className={active === index ? 'active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section section--light" id="faq">
      <div className="page-width faq-grid">
        <SectionHeading
          eyebrow="Production questions, answered"
          title="What to know before you book."
          copy="Clear answers about rentals, studio sessions, live audio, lighting, LED walls, travel, and technical support."
        />
        <div className="accordion reveal">
          {siteData.faqs.map((faq, index) => {
            const expanded = open === index;
            return (
              <div className={`accordion-item ${expanded ? 'accordion-item--open' : ''}`} key={faq.question}>
                <button onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded}>
                  <span>{faq.question}</span>
                  <Icon name="chevron" />
                </button>
                <div className="accordion-answer"><p>{faq.answer}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    contactMethod: 'Email',
    serviceType: '',
    date: '',
    audience: '',
    location: '',
    details: '',
  });

  const summary = useMemo(() => (
    `IPSY Productions inquiry

Name: ${form.name || '—'}
Email: ${form.email || '—'}
Phone: ${form.phone || '—'}
Preferred contact: ${form.contactMethod}
Service: ${form.serviceType || '—'}
Date: ${form.date || '—'}
Audience / project size: ${form.audience || '—'}
Location: ${form.location || '—'}

Technical details:
${form.details || '—'}`
  ), [form]);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  useEffect(() => {
    const selectService = (event) => {
      setForm((current) => ({ ...current, serviceType: event.detail }));
    };

    window.addEventListener('ipsy:select-service', selectService);
    return () => window.removeEventListener('ipsy:select-service', selectService);
  }, []);

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${form.serviceType || 'Production'} inquiry — ${form.date || 'date TBD'}`);
    const body = encodeURIComponent(summary);
    window.location.href = `mailto:${siteData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="page-width contact-grid">
        <div className="contact-copy">
          <div className="eyebrow eyebrow--light reveal"><span />Let’s build the system</div>
          <h2 className="reveal">Your space.<br />Your production.<br /><em>Your impact.</em></h2>
          <p className="reveal">Send the technical basics and start a conversation about the right sound, lighting, studio, rental, or LED solution.</p>
          <div className="contact-details reveal">
            <a href={`mailto:${siteData.contact.email}`}><Icon name="mail" /><span><small>Email</small>{siteData.contact.email}</span></a>
            <a href={`tel:${siteData.contact.phone.replace(/[^\d+]/g, '')}`}><Icon name="phone" /><span><small>Phone</small>{siteData.contact.phone}</span></a>
            <div><Icon name="location" /><span><small>Service area</small>{siteData.contact.serviceArea}</span></div>
          </div>
        </div>

        <form className="inquiry-form reveal" onSubmit={submit}>
          <div className="form-heading">
            <div>
              <span>Production inquiry</span>
              <h3>How can we help?</h3>
            </div>
          </div>

          <div className="form-row">
            <label>
              Your name
              <input name="name" value={form.name} onChange={update} placeholder="Name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={update} placeholder="you@email.com" required />
            </label>
          </div>

          <div className="form-row">
            <label>
              Phone number
              <input name="phone" type="tel" value={form.phone} onChange={update} placeholder="(000) 000-0000" required />
            </label>
            <label>
              Preferred contact method
              <select name="contactMethod" value={form.contactMethod} onChange={update}>
                <option>Email</option>
                <option>Phone call</option>
                <option>Text message</option>
              </select>
            </label>
          </div>

          <div className="form-row form-row--three">
            <label>
              Service needed
              <select name="serviceType" value={form.serviceType} onChange={update} required>
                <option value="" disabled>Select a package or service</option>
                {siteData.serviceTypes.map((type) => <option key={type}>{type}</option>)}
                {siteData.packages.map((item) => <option key={item.name}>{item.name}</option>)}
              </select>
            </label>
            <label>
              Production date
              <input name="date" type="date" value={form.date} onChange={update} />
            </label>
            <label>
              Audience size
              <input name="audience" type="number" min="1" step="1" value={form.audience} onChange={update} placeholder="Guests" />
            </label>
          </div>

          <label>
            Venue, studio, or city
            <input name="location" value={form.location} onChange={update} placeholder="Venue, studio, city, or delivery address" />
          </label>

          <label>
            Technical details
            <textarea name="details" value={form.details} onChange={update} placeholder="Room size, inputs, performers, rental list, studio goals, LED wall dimensions, lighting needs, load-in access..." rows="5" />
          </label>

          <div className="form-actions">
            <button className="button button--gold" type="submit">Send Quote Request <Icon name="arrow" size={17} /></button>
          </div>
          <p className="form-note">This demo opens your email app. Replace it with Formspree, Netlify Forms, HubSpot, or your own API when publishing.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-top">
        <a className="footer-brand" href="#home">
          <img src={siteData.brand.logo} alt="IPSY Productions" />
          <span><strong>{siteData.brand.name}</strong><small>{siteData.brand.tagline}</small></span>
        </a>
        <div className="footer-links">
          {siteData.navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-social">
          <a href={siteData.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} aria-hidden="true" /></a>
          <a href={siteData.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><FontAwesomeIcon icon={faYoutube} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} {siteData.brand.name}. All rights reserved.</span>
        <span>Engineered for clear sound, strong visuals, and reliable production.</span>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <div className="cursor-glow" aria-hidden="true" />
      <Navigation />
      <main>
        <Hero />
        <Stats />
        <Process />
        <Capabilities />
        <Pricing />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
