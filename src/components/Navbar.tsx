"use client";

interface NavbarProps {
    currentTheme: string;
    setTheme: (theme: string) => void;
    lang: "es" | "en";
    setLang: (lang: "es" | "en") => void;
}

export default function Navbar({ currentTheme, setTheme, lang, setLang }: NavbarProps) {
    return (
        <nav className="mb-8 border-4 border-black bg-[var(--card-bg)] p-4 shadow-[6px_6px_0px_0px_var(--border-main)] flex flex-wrap justify-between items-center gap-4 transition-colors">
            <div className="font-black text-xl tracking-wider uppercase bg-black text-white px-3 py-1">
                DEV_LAB // PORTAFOLIO
            </div>

            <div className="flex flex-wrap items-center gap-4">
                {/* Selector de Idiomas */}
                <div className="flex items-center gap-1 border-2 border-[var(--border-main)] p-1 bg-[var(--card-bg)]">
                    <button
                        onClick={() => setLang("es")}
                        className={`px-2 py-0.5 text-xs font-black ${lang === "es" ? "bg-[var(--accent-yellow)] text-black" : "opacity-70"}`}
                    >
                        ES
                    </button>
                    <button
                        onClick={() => setLang("en")}
                        className={`px-2 py-0.5 text-xs font-black ${lang === "en" ? "bg-[var(--accent-yellow)] text-black" : "opacity-70"}`}
                    >
                        EN
                    </button>
                </div>

                {/* Control de Temas */}
                <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase">Tema:</span>
                    <button
                        onClick={() => setTheme("dark")}
                        className={`px-3 py-1 text-xs font-bold border-2 border-[var(--border-main)] ${currentTheme === "default" ? "bg-yellow-300 text-black" : "opacity-70"
                            }`}
                    >
                        DARK
                    </button>
                    <button
                        onClick={() => setTheme("light")}
                        className={`px-3 py-1 text-xs font-bold border-2 border-[var(--border-main)] ${currentTheme === "cyberpunk" ? "bg-pink-500 text-white" : "opacity-70"
                            }`}
                    >
                        LIGHT
                    </button>
                    <button
                        onClick={() => setTheme("terminal")}
                        className={`px-3 py-1 text-xs font-bold border-2 border-[var(--border-main)] ${currentTheme === "terminal" ? "bg-green-400 text-black" : "opacity-70"
                            }`}
                    >
                        TERMINAL
                    </button>
                    <button
                        onClick={() => setTheme("fosforescente")}
                        className={`px-3 py-1 text-xs font-bold border-2 border-[var(--border-main)] ${currentTheme === "fosforescente" ? "bg-purple-500 text-white" : "opacity-70"
                            }`}
                    >
                        FOSFORESCENTE
                    </button>
                    <button
                        onClick={() => setTheme("accessibility")}
                        className={`px-3 py-1 text-xs font-bold border-2 border-[var(--border-main)] transition-all ${currentTheme === "accessibility"
                                ? "bg-yellow-300 text-black shadow-[2px_2px_0px_0px_var(--border-main)]"
                                : "bg-[var(--bg-main)] opacity-70 hover:opacity-100"
                            }`}
                    >
                        ACCESIBILIDAD
                    </button>
                </div>
            </div>
        </nav>
    );
}