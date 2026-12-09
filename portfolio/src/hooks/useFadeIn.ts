// Hooks do React usados neste arquivo:
// - useRef: guarda uma referência a um elemento do DOM (sem causar re-render)
// - useState: guarda um valor que, ao mudar, faz o componente renderizar de novo
// - useEffect: executa código "de fora" do render (aqui, criar o observer)
import { useEffect, useRef, useState } from "react";

export function useFadeIn(threshold = 0.12) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    obs.disconnect();

                }
            },
            { threshold }
        );

        obs.observe(el);
        
        return () => obs.disconnect();
    }, [threshold]);

    return { ref, visible};
}