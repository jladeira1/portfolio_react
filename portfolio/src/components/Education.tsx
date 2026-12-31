import { useFadeIn } from "../hooks/useFadeIn";
import { education } from "../data/content";
import { GlassCard } from "./GlassCard";

export function Education (){
    const { ref, visible } = useFadeIn();
    return (
        <section id="formacao" className="py-6 sm:py-10 px-5 sm:px-6" ref={ref as React.Ref<HTMLElement>}>
            <GlassCard className="max-w-5xl mx-auto p-6 sm:p-10 md:p-12">
                <p className="text-base tracking-widest uppercase mb-10"
                style={{
                    color:"#d4f564",
                    letterSpacing: "0.18em",
                    opacity: visible ? 1 : 0,
                    transform: "opacity 0.6s ease",
                }}>
                    Formação
                </p>
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {education.map((edu, i) => (
                    <div key={i} className="p-5 rounded-xl" style={{
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                        border:"1px solid rgba(255,255,255,0.09)",
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(24px)",
                        transition: `opacity 0.6s ease ${0.08 + i * 0.07}s, transform 0.6s ease ${0.08 + i * 0.07}s, border-color 0.25s box-shadow 0.25s`,
                    }}
                        onMouseEnter={e => {e.currentTarget.style.borderColor = "rgba(212,245,100,0.3)"; e.currentTarget.style.boxShadow = "0 4px 32px rgba(212,245,100,0.06)"}}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}>
                            <p className="text-xs mb-1.5" style={{ color: "#ccc" }}>{edu.institution}</p>
                            <p className="text-xs sm:text-sm font-semibold mb-2 leading-snug" style={{ color: "#f0ede8" }}>{edu.course}</p>
                            <p className="text-xs leading-relaxed" style={{ color: "#666" }}>{edu.desc}</p>

                    </div>
                ))}
                </div>
            </GlassCard>
        </section>
    );
}