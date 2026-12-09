import type { CSSProperties, ReactNode } from "react";

export function GlassCard({
    children,
    className = "",
    style = {},
}: {
    children: ReactNode;
    className?: string; //opcional
    style?: CSSProperties; //opcional
}) {
    return (
        <div
            className={`rounded-2x1 ${className}`}
            style={{
                background: "rgba(20,20,20,0.45)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur (20px)",
                border: "1px solid rgba (255,255,255,0.1)",
                boxShadow: "0 24px 70px rgba(0,0,0,0.45)",
                ...style,
            }}
            >
                {children}
            </div>
    );
}