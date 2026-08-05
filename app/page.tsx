"use client";

import { useEffect, useState } from "react";
import { menuCategories, site } from "./siteContent";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].name);
  const activeMenu = menuCategories.find((category) => category.name === activeCategory)!;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className="header">
        <a className="logo-link" href="#pocetna" aria-label="Bašta u centru — početna">
          <img src="/images/basta-logo.jpg" alt="Bašta u centru" />
        </a>
        <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Otvori navigaciju"><span /><span /></button>
        <nav className={menuOpen ? "open" : ""} aria-label="Glavna navigacija">
          <a href="#o-nama" onClick={() => setMenuOpen(false)}>O nama</a>
          <a href="#jelovnik" onClick={() => setMenuOpen(false)}>Jelovnik</a>
          <a href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
          <a className="reserve" href={`tel:${site.phone.replace(/\s/g, "")}`}>Rezerviši sto</a>
        </nav>
      </header>

      <section id="pocetna" className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="kicker">Kafe · Restoran · Vrbas</p>
          <h1>Bašta<br /><em>u centru</em></h1>
          <p>Mesto za jutarnju kafu, dobar zalogaj i večeri koje se pamte.</p>
          <a className="primary-button" href="#jelovnik">Pogledaj jelovnik</a>
        </div>
      </section>

      <section id="o-nama" className="about section">
        <div className="about-copy reveal">
          <p className="kicker dark">O nama</p>
          <h2>Vaše mesto<br />u srcu grada.</h2>
          <p>Bašta u centru je prijatna gradska oaza u kojoj se spajaju dobra hrana, odlična kafa i opuštena atmosfera. Bilo da dolazite na doručak, ručak sa porodicom ili večernje druženje, kod nas ste uvek dobrodošli.</p>
          <a className="text-link" href="#kontakt">Pronađite nas <span>→</span></a>
        </div>
        <div className="about-images reveal">
          <img className="about-main" src="/images/basta-ambijent.jpg" alt="Enterijer restorana Bašta u centru" />
          <img className="about-small" src="/images/basta-enterijer.jpg" alt="Večernja atmosfera u Bašti u centru" />
        </div>
      </section>

      <section id="jelovnik" className="menu section">
        <div className="section-head reveal">
          <div><p className="kicker dark">Naša ponuda</p><h2>Jelovnik</h2></div>
          <p>Cene su izražene u dinarima. Izaberite kategoriju i pronađite nešto po svom ukusu.</p>
        </div>
        <div className="menu-tabs reveal" role="tablist" aria-label="Kategorije jelovnika">
          {menuCategories.map((category) => (
            <button key={category.name} className={activeCategory === category.name ? "active" : ""} onClick={() => setActiveCategory(category.name)} role="tab" aria-selected={activeCategory === category.name}>{category.name}</button>
          ))}
        </div>
        <div className="menu-grid" key={activeCategory}>
          {activeMenu.items.map((item) => (
            <article className="menu-item" key={item.name}>
              <div><h3>{item.name}</h3>{item.description && <p>{item.description}</p>}</div>
              <strong>{item.price}<small> RSD</small></strong>
            </article>
          ))}
        </div>
        <p className="menu-note">Za informacije o alergenima obratite se našem osoblju.</p>
      </section>

      <section id="kontakt" className="contact">
        <div className="contact-copy reveal">
          <p className="kicker">Kontakt</p>
          <h2>Vidimo se<br />u Bašti.</h2>
          <div className="contact-list">
            <div><span>Adresa</span><p>{site.address}</p></div>
            <div><span>Telefon</span><p><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p></div>
            <div><span>Radno vreme</span><p>{site.hours.map((hours) => <span key={hours}>{hours}<br /></span>)}</p></div>
          </div>
          <a className="primary-button light" href={`tel:${site.phone.replace(/\s/g, "")}`}>Pozovi za rezervaciju</a>
        </div>
        <iframe src={site.mapEmbedUrl} title="Lokacija restorana Bašta u centru" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </section>

      <footer>
        <img src="/images/basta-logo.jpg" alt="Bašta u centru" />
        <p>© {new Date().getFullYear()} Bašta u centru. Sva prava zadržana.</p>
        <div><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a><a href="#pocetna">Na vrh ↑</a></div>
      </footer>
    </main>
  );
}
