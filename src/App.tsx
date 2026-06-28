import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "./styles.css";

// ============================================
// TIPOS
// ============================================
interface NavLink {
  href: string;
  label: string;
}

interface AreaItem {
  icon: string;
  title: string;
  desc: string;
}

interface FormacionItem {
  title: string;
  inst: string;
}

interface ContactForm {
  nombre: string;
  email: string;
  mensaje: string;
}

interface WhatsAppIconProps {
  width?: number;
  height?: number;
}

interface NavbarProps {
  scrolled: boolean;
}

// ============================================
// DATOS (podés moverlos a un archivo separado)
// ============================================
const NAV_LINKS: NavLink[] = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#enfoque", label: "Mi enfoque" },
  { href: "#areas", label: "Áreas de atención" },
  { href: "#formacion", label: "Formación" },
  { href: "#modalidad", label: "Modalidad" },
  { href: "#contacto", label: "Contacto" },
];

const AREAS: AreaItem[] = [
  { icon: "❤️", title: "Terapia de pareja", desc: "Fortalecimiento de la comunicación, resolución de conflictos y reconstrucción del vínculo afectivo." },
  { icon: "👨‍👩‍👧", title: "Orientación familiar", desc: "Acompañamiento en dinámicas familiares, roles parentales y construcción de un hogar sano." },
  { icon: "🧠", title: "Salud mental y bienestar emocional", desc: "Manejo de ansiedad, depresión, duelos y otros procesos que afectan la calidad de vida." },
  { icon: "🌱", title: "Desarrollo personal", desc: "Autoconocimiento, potenciamiento de recursos y crecimiento en todas las etapas de la vida." },
  { icon: "🤝", title: "Fortalecimiento de vínculos saludables", desc: "Mejora en las relaciones interpersonales y habilidades de conexión genuina." },
  { icon: "🧘", title: "Manejo del estrés y mindfulness", desc: "Herramientas de regulación emocional y técnicas de atención plena para el día a día." },
  { icon: "💬", title: "Acompañamiento en procesos de cambio y crisis vitales", desc: "Transiciones, decisiones importantes y momentos de transformación personal." },
];

const FORMACION: FormacionItem[] = [
  { title: "Licenciada en Psicología Clínica", inst: "Universidad Austral de Argentina" },
  { title: "Licenciada en Orientación Familiar", inst: "UTCD de Paraguay" },
  { title: "Máster en Psicología y Gestión Familiar", inst: "En curso" },
  { title: "Diplomatura en Afectividad y Sexualidad", inst: "Formación especializada" },
  { title: "Formación en Teología del Cuerpo", inst: "Enfoque antropológico integral" },
  { title: "Certificación Mindfulness-Based Stress Reduction (MBSR)", inst: "Técnicas de reducción de estrés" },
  { title: "Formación en Bioética", inst: "Ética aplicada a la vida y la salud" },
  { title: "Miembro de la AAOF", inst: "Asociación Argentina de Orientadores Familiares" },
  { title: "Más de 18 años de experiencia profesional", inst: "Acompañamiento sostenido en educación y clínica" },
];

// ============================================
// SVG: Ícono de WhatsApp reutilizable
// ============================================
const WhatsAppIcon = ({ width = 20, height = 20 }: WhatsAppIconProps) => (
  <svg width={width} height={height} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ============================================
// HOOK: Scroll Reveal con IntersectionObserver
// ============================================
function useScrollReveal(): void {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}

// ============================================
// HOOK: Navbar scroll effect
// ============================================
function useNavbarScroll(): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

// ============================================
// HOOK: Lógica del formulario de contacto
// ============================================
function useContactForm() {
  const [form, setForm] = useState<ContactForm>({ nombre: "", email: "", mensaje: "" });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const { nombre, email, mensaje } = form;
    const subject = encodeURIComponent("Consulta desde la web - " + nombre);
    const body = encodeURIComponent(
      "Nombre: " + nombre + "\nEmail: " + email + "\n\nMensaje:\n" + mensaje
    );
    window.location.href = `mailto:centrodepsicologiayfamilia@gmail.com?subject=${subject}&body=${body}`;
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return { form, handleChange, handleSubmit };
}

// ============================================
// COMPONENTE: Navbar
// ============================================
function Navbar({ scrolled }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const toggleMenu = (): void => {
    setMenuOpen((prev) => !prev);
    document.body.style.overflow = !menuOpen ? "hidden" : "";
  };

  const closeMenu = (): void => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  useEffect(() => {
    const onResize = (): void => {
      if (window.innerWidth > 900) closeMenu();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
        <a href="#inicio" className="logo">
          Lic. Teresita María Feyuk
          <span>Psicóloga Clínica</span>
        </a>
        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
           
        </div>
        <div
          className={`hamburger${menuOpen ? " active" : ""}`}
          id="hamburger"
          onClick={toggleMenu}
          role="button"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <div className={`mobile-nav${menuOpen ? " active" : ""}`} id="mobileNav">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
        ))}
        <a
          href="https://wa.me/5493764231462"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
          onClick={closeMenu}
        >
          <WhatsAppIcon width={16} height={16} />
          Solicitar Turno
        </a>
      </div>
    </>
  );
}

// ============================================
// COMPONENTE: Hero
// ============================================
function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot"></span>
            Atención personalizada
          </div>
          <h1>Lic. Teresita María Feyuk</h1>
          <p className="hero-subtitle">Psicóloga Clínica y Orientadora Familiar</p>
          <p className="hero-description">
            Acompañamiento profesional para adultos, parejas y familias desde una mirada integral biopsicoespiritual.
          </p>
          <ul className="hero-locations">
            <li><span className="icon">📍</span> Atención presencial en Posadas (Argentina) y Encarnación (Paraguay)</li>
            <li><span className="icon">💻</span> Atención online</li>
          </ul>
          <div className="hero-tags">
            {["Salud Mental", "Vínculos Saludables", "Terapia de Pareja", "Enfoque Psico-Espiritual"].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <a href="https://wa.me/5493764231462" target="_blank" rel="noopener noreferrer" className="hero-cta">
            <WhatsAppIcon />
            Solicitar Turno por WhatsApp
          </a>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-frame"></div>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAun9G8lXgdXblBJ9LGrS-reH6qA8N4vjmfEiKrnI7UBoY50HekeNaDlFv&s=10"
            alt="Fotografía profesional de la psicóloga"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Sobre Mí
// ============================================
function SobreMi() {
  return (
    <section className="sobre-mi" id="sobre-mi">
      <div className="sobre-mi-inner">
        <div className="sobre-mi-image reveal">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1jcNq1yDZvJZikLrZ8nNMm0EJyLJv56PoGkz3kQ6V5Wfw6Qjy8BR54ehL&s=10"
            alt="Psicóloga en consulta"
          />
        </div>
        <div className="sobre-mi-content reveal reveal-delay-2">
          <span className="section-label">Sobre mí</span>
          <h3>Lic. Teresita María Feyuk</h3>
          <p>Soy <span className="highlight">Psicóloga Clínica y Orientadora Familiar</span>, licenciada por la UTCD de Paraguay y la Universidad Austral de Argentina.</p>
          <p>Con más de <span className="highlight">18 años de experiencia</span> en el ámbito educativo y el acompañamiento de personas y familias, trabajo desde un <span className="highlight">enfoque sistémico e integral</span> que considera las dimensiones biológica, psicológica, social y espiritual de cada persona.</p>
          <p>Actualmente continúo mi formación académica en Orientación Familiar y Psicología y Gestión Familiar, complementando mi práctica profesional con estudios en <span className="highlight">afectividad, sexualidad, mindfulness y bioética</span>.</p>
          <p>Mi propósito es brindar un espacio de <span className="highlight">escucha, acompañamiento y crecimiento personal</span> que favorezca el bienestar emocional y el fortalecimiento de vínculos saludables.</p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Mi Enfoque
// ============================================
function MiEnfoque() {
  return (
    <section className="mi-enfoque" id="enfoque">
      <div className="enfoque-inner reveal">
        <span className="section-label">Mi enfoque</span>
        <div className="quote-mark">"</div>
        <h2>Una mirada integral de la persona</h2>
        <p>Cada historia es única. Por eso, el proceso terapéutico se desarrolla considerando la realidad personal, familiar y relacional de cada paciente.</p>
        <p>El enfoque sistémico y psicoespiritual permite abordar los desafíos emocionales desde una perspectiva amplia, promoviendo el crecimiento personal, la salud mental y la construcción de relaciones más saludables.</p>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Áreas de Atención
// ============================================
function Areas() {
  return (
    <section className="areas" id="areas">
      <div className="section-header reveal">
        <span className="section-label">Áreas de atención</span>
        <h2>Espacios de acompañamiento</h2>
        <p>Ofrezco un acompañamiento profesional adaptado a las necesidades de cada persona, pareja o familia.</p>
      </div>
      <div className="areas-grid">
        {AREAS.map((area, i) => (
          <div key={area.title} className={`area-card reveal${i > 0 ? ` reveal-delay-${Math.min(i, 5)}` : ""}`}>
            <span className="area-icon">{area.icon}</span>
            <h3>{area.title}</h3>
            <p>{area.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Formación
// ============================================
function Formacion() {
  return (
    <section className="formacion" id="formacion">
      <div className="section-header reveal">
        <span className="section-label">Formación y experiencia</span>
        <h2>Trayectoria profesional</h2>
        <p>Un recorrido de constante crecimiento y especialización en el acompañamiento de personas y familias.</p>
      </div>
      <div className="formacion-grid">
        {FORMACION.map((item, i) => (
          <div key={item.title} className={`formacion-card reveal${i > 0 ? ` reveal-delay-${Math.min((i % 5) + 1, 5)}` : ""}`}>
            <div className="check">✓</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.inst}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Modalidad
// ============================================
function Modalidad() {
  return (
    <section className="modalidad" id="modalidad">
      <div className="section-header reveal">
        <span className="section-label">Modalidad de atención</span>
        <h2>Atención a tu medida</h2>
        <p>Podés elegir la modalidad que más se adapte a tu situación y ubicación.</p>
      </div>
      <div className="modalidad-grid">
        <div className="modalidad-card reveal">
          <div className="card-icon">📍</div>
          <h3>Atención Presencial</h3>
          <div className="location">
            <span className="loc-icon">🏢</span>
            <p><strong>Centro de Atención Integral "Psicología y Familia"</strong><br />Rivadavia 2185, Posadas, Misiones, Argentina</p>
          </div>
          <div className="location">
            <span className="loc-icon">🏥</span>
            <p><strong>Clínica Dharma</strong><br />Gral. Artigas y Gral. Cabañas, Encarnación, Paraguay</p>
          </div>
        </div>
        <div className="modalidad-card reveal reveal-delay-2">
          <div className="card-icon">💻</div>
          <h3>Atención Online</h3>
          <p>Sesiones virtuales para pacientes de cualquier ubicación. La misma calidad de atención, desde la comodidad de tu espacio.</p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Contacto
// ============================================
function Contacto() {
  const { form, handleChange, handleSubmit } = useContactForm();

  return (
    <section className="contacto" id="contacto">
      <div className="contacto-inner">
        <div className="contacto-info reveal">
          <span className="section-label">Contacto</span>
          <h2>Agenda una consulta</h2>
          <p>Estoy aquí para acompañarte. Elegí la forma de contacto que prefieras y daremos el primer paso juntos.</p>

          <div className="contacto-list">
            <div className="contacto-item">
              <div className="icon-box">📱</div>
              <div className="info">
                <h3>WhatsApp</h3>
                <a href="https://wa.me/5493764231462" target="_blank" rel="noopener noreferrer">+54 9 376 423 1462</a>
              </div>
            </div>
            <div className="contacto-item">
              <div className="icon-box">📧</div>
              <div className="info">
                <h3>Correo electrónico</h3>
                <a href="mailto:centrodepsicologiayfamilia@gmail.com">centrodepsicologiayfamilia@gmail.com</a>
              </div>
            </div>
            <div className="contacto-item">
              <div className="icon-box">☎️</div>
              <div className="info">
                <h3>Paraguay</h3>
                <p>071 200 555 / 071 205 680</p>
              </div>
            </div>
          </div>

          <a href="https://wa.me/5493764231462" target="_blank" className="contacto-cta" rel="noopener noreferrer">
            <WhatsAppIcon />
            Contactar por WhatsApp
          </a>
        </div>

        <div className="form-card reveal reveal-delay-2">
          <h3>Envianos tu consulta</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Tu nombre y apellido"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                placeholder="Contame en qué puedo ayudarte..."
                value={form.mensaje}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="form-submit">
              Enviar Consulta
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Redes Sociales
// ============================================
function Redes() {
  return (
    <section className="redes" id="redes">
      <div className="reveal">
        <h2>Sígueme en redes</h2>
        <p>Comparto contenido sobre salud mental, relaciones saludables, familia y bienestar emocional.</p>
        <div className="redes-icons">
          <a href="https://www.instagram.com/ps_teresita/" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/teresita-maria-feyuk-ba18528a/?skipRedirect=true" aria-label="LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@mgtr.teresitamariafeyuk8810" aria-label="YouTube" title="YouTube">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
            </svg>
          </a>
          <a href="https://www.facebook.com/tmfeyuk/" aria-label="Facebook" title="Facebook">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

// ============================================
// COMPONENTE: Footer
// ============================================
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-name">Lic. Teresita María Feyuk</div>
      <div className="footer-role">Psicóloga Clínica y Orientadora Familiar</div>
      <div className="footer-tags">
        {["Salud Mental", "Vínculos Saludables", "Terapia de Pareja", "Enfoque Psico-Espiritual"].map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <div className="footer-copy">© 2026 Todos los derechos reservados.</div>
    </footer>
  );
}

// ============================================
// COMPONENTE: WhatsApp flotante
// ============================================
function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5493764231462"
      target="_blank"
      className="whatsapp-float"
      aria-label="Contactar por WhatsApp"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon width={28} height={28} />
    </a>
  );
}

// ============================================
// COMPONENTE RAÍZ: App
// ============================================
export default function App() {
  const scrolled = useNavbarScroll();
  useScrollReveal();

  return (
    <>
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <SobreMi />
        <MiEnfoque />
        <Areas />
        <Formacion />
        <Modalidad />
        <Contacto />
        <Redes />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
