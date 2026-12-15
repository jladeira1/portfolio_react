import heroBg from "../assets/hero-bg.webp";

export function BackgroundLayer() {
    return (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
            <img
            src={heroBg}
            alt=""
            className="w-full h-full object-cover"
            style={{
                objectPosition: "center 30%"
            }}
            />
            <div className="absolute inset-0"
            style={{
                background:
                "linear-gradient(180deg, rgba(8,10,12,0.55) 0%, rgba(8,10,12,0.35) 20%, rgba(8,10,12,0.55) 60%, rgba(8,10,12,0.8) 100%)",
            }}
            />
        </div>
    )
}