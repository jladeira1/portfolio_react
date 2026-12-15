import { useFadeIn } from "../hooks/useFadeIn";
import { WHATSAPP_URL, LINKEDIN_URL } from "../data/content";
import { WhatsAppIcon, LinkedInIcon } from "./icons/SocialIcons";

export function Contact() {
    const { ref, visible } = useFadeIn();
    return (
    <section className="py-16 sm:py-24 px-5 sm:px-6" ref={ref as React.Ref<HTMLElement>}>
        <div className="max-w-4x1 mx-auto text-center">
            <h2 className="font-bold mb-4" 
                style={{
                    color: "#f0ede8",letterSpacing: "-0.02em",
                    fontSize: "clamp(2rem, 8vw, 3.5rem)",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(24px)",
                    transition: "opacity 0.7s ease, transform 0.7s ease",
            }}>
                Vamos{" "}
                <span style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400, color: "#d4f564" }}>
                    Conversar?
                </span>
            </h2>
            <p className="text-sm mb-8" style={{
            color: "#f0ede8",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.7s ease 0.15s",
            }}>
                Aberto a projetos, freelas e oportunidades de emprego.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3" style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s",
            }}>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold"
                style={{ background: "#d4f564", color: "#0e0e0e", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 0 36px rgba(212,245,100,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}>
                <WhatsAppIcon />
                WhatsApp
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-medium"
                style={{ background: "rgba(255,255,255,0.07)", color: "#f0ede8", border: "1px solid rgba(255,255,255,0.12)", transition: "background 0.2s, transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "scale(1)"; }}>
                <LinkedInIcon />
                LinkedIn
                </a>
            </div>
        </div>
    </section>
    );
}