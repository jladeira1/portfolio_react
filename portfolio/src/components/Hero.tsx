import { useCallback, useEffect, useRef, useState } from "react";
import { WHATSAPP_URL, LINKEDIN_URL } from "../data/content";
import { ArrowUpRight } from "./icons/ArrowUpRight.tsx";

export function Hero() {
    const [mounted, setMounted] = useState(false);
    const heroRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 80);
        return () => clearTimeout(t);
    }, [])

    const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const rect = heroRef.current?.getBoundingClientRect();
        if (!rect || !glowRef.current) return;
        glowRef.current.style.left = `${e.clientX - rect.left}px`;
        glowRef.current.style.top = `${e.clientY - rect.top}px`;
        glowRef.current.style.opacity = "1";
    }, []);

    const onMouseLeave = useCallback(() => {
        if (glowRef.current) glowRef.current.style.opacity = "0"
    }, []);
    
    return (
        <section
        ref={heroRef}
        className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-10 relative overflow-hidden"
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        >
            <div
            ref={glowRef} style={{
                position: "absolute", width: 480, height: 480, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(212,245,100,0.07) 0%, transparent 70%",
                transform: "translate(-50%,-50%)", pointerEvents: "none", opacity: 0,
                transition: "opacity 0.4s ease",
            }} />
            
            <div className="w-full max-w-5xl rounded-2xl overflow-hidden" style={{
                background: "rgba(20,20,20,0.45)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(32px) scale(0.98)",
                transition: "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)",
            }}>
                <div className="flex items-center gap-2 px-4 py-3"
                style={{
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(36,36,36,0.5)"
                }}>
                        <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
                        <span className="flex-1" />
                        <span className="text-xs" style={{ color: "#555" }}>+</span>
                </div>
                
            </div>
            
        </section>
    );
}
