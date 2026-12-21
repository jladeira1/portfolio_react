import { useEffect, useRef, useState } from "react";
import { useFadeIn } from "../hooks/useFadeIn";
import { experiences, type Experience as ExperienceItem } from "../data/content";
import { GlassCard } from "./GlassCard";


function AccordionItem({ exp, open, onToggle } : {
    exp: ExperienceItem; open: boolean; onToggle: () => void;
}) {
    const bodyRef = useRef<HTMLDivElement>(null);
    const [height, setHeight] = useState(0);
        useEffect(() => {
            setHeight(open && bodyRef.current ? bodyRef.current.scrollHeight : 0);
        }, [open]);
        return (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <button className="w-full flex items-start justify-between py-5 text-left"
                onClick={onToggle}
                style={{ transition: "opacity 0.2s"}}
                onMouseEnter={ e => (e.currentTarget.style.opacity = "0.75")}
                onMouseLeave={ e => (e.currentTarget.style.opacity = "1")}
                >
                <div className="pr-4">
                    <p className="text-sm sm:text-base font-semibold" style={{ color : "#f0ede8"}}>
                    {exp.role}
                    </p>
                    <p className="text-xs sm:text-sm mt-0.5" style={{ color: "#666" }}>{exp.company}</p>
                </div>
                <span style={{
                    color: "#555", fontSize:20, lineHeight: 1, marginTop: 4, flexShrink: 0,
                    transform: open ? "rotate(45deg)" : "rotate(0deg)",
                    transition:  "transition 0.3s cubic-bezier(0.22,1,0.36,1)",
                    display: "inline-block",
                }}>
                    +
                </span>
            </button>


            <div style={{ overflow: "hidden", height, transition: "height 0.4s cubic-bezier(0.22,1,0.36,1)"}}>
                <div ref={bodyRef} className="pb-5">
                    <p className="text-xs sm:text-sm leading-relaxed" 
                    style={{color: "#888"}}
                    >
                    {exp.desc}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  const { ref, visible } = useFadeIn();
  return (
    <section id="experiencia" className="py-6 sm:py-10 px-5 sm:px-6" ref={ref as React.Ref<HTMLElement>}>
        <GlassCard className="max-w-5xl mx-auto p-6 sm:p-10 md:p-12">
            <p className="text-base tracking-widest uppercase mb-10" 
                style={{
                    color: "#d4f564", letterSpacing: "0.18em",
                    opacity: visible ? 1:0, transition: "opacity 0.6s ease",
            }}>
                Experiência
            </p>
            <div>
                {experiences.map((exp, i) => (
                    <div key={i} 
                    style={{
                        opacity: visible ? 1:0,
                        transform: visible ? "translateY(0)" : "translateY(20px)",
                        transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s`,
                    }}>
                        <AccordionItem exp={exp} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
                    </div>
                ))}
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }} />
            </div>
        </GlassCard>
    </section>
  );
}