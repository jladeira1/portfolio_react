import { useFadeIn } from "../hooks/useFadeIn";
import { skills } from "../data/content";
import { GlassCard } from "./GlassCard";

export function About() {
    const { ref, visible } = useFadeIn();
    return (
        <section id="sobre" className="py-6 sm:py-10 px-5 sm:px-6" ref={ref as React.Ref<HTMLElement>}>
            <GlassCard className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-start p-6 sm:p-10 md:p-12">
                <div style={{
                    opacity: visible ? 1:0,
                    transform: visible ? "translateY(0)" : "translateY(32px)",
                    transition: "opacity 0.7s ease 0.05s, transform 0.7s ease 0.05s",
                }}>
                    <p className="text-base tracking-widest uppercase mb-5" 
                    style={{ color: "#d4f564", letterSpacing: "0.18em"}}>
                        Sobre
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug mb-5" 
                    style={{color: "#f0ede8", letterSpacing: "-0.02em" }}>
                        Tecnologia Aplicada{" "} 
                        <span style={{
                            fontFamily:"'Instrument Serif', serif", 
                            fontStyle: "italic",
                            fontWeight: 400,
                        }}>
                            de ponta a ponta
                        </span>
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed"
                    style={{
                        color: "#aaa"
                    }}> 
                        Graduado em Análise e Desenvolvimento de Sistema e com formação técnica e pós-graduações na área de TI, construí minha jornada aplicando tecnologia na automação de processos e análise de dados. Atuo como Desenvolvedor Full Stack focado no ecossistema C# / .NET e React, em constante aprimoramento em engenharia de software e Inteligência Artificial.
                    </p>
                </div>
                <div >
                    <p className="text-xs tracking-widest uppercase mb-5"
                    style={{
                    color: "#aaa",
                    letterSpacing:"0.18em",
                    opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 0.15s",
                }}>
                        Habilidades
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, i) => (
                            <span key={skill} className="text-xs px-3 py-1.5 rounded-full" 
                            style={{
                                background: "rgba(255,255,255,0.06)",
                                color: "#ccc",
                                border:"1px solid rgba(255,255,255,0.1)",
                                opacity: visible ? 1 : 0,
                                transform: visible ? "translateY(0)" : "translateY(10px)",
                                transition: `opacity 0.5s ease ${0.2 + i * 0.04}s, transform 0.5s ease ${0.2 + i *0.4}s, background 0.2s, color 0.2s, border-color 0.2s`,
                                cursor: "default",
                            }}

                            onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,245,100,0.1)"; e.currentTarget.style.color = "#d4f564"; e.currentTarget.style.borderColor = "rgba(212,245,100,0.3)"; }}
                            
                            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "#ccc"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </GlassCard>
        </section>
    )
}