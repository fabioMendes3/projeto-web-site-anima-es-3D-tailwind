import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import Button from "./Button";
import { useWindowScroll } from "react-use";
import { gsap } from "gsap";

const NavBar = () => {
    const navContainerRef = useRef(null);
    const audiElementRef = useRef(null);
    const [isAudioPlaying, setIsAudioPlaying] = useState(false); // estado do audio
    const [isIndicatorActive, setisIndicatorActive] = useState(false); // estado do indicador do audio
    const lastScrollYRef = useRef(0); // ultima posição de scroll

    const navItems = ['Nexus','Vault','Prologue','About','Contact'];// itens do navigation

    const toggleAudioIndicator = () => {
        setIsAudioPlaying((prev) => !prev ); // alterna o estado do audio
        setisIndicatorActive((prev) => !prev ); // alterna o estado do indicador do audio
    } // indicador do audio

    const { y: currentscrollY } = useWindowScroll();// pega a posiçao do scroll na janela

    useEffect(() => {
        const isAtTop = currentscrollY === 0;

        if (navContainerRef.current) {
            navContainerRef.current.classList.toggle('floating-nav', !isAtTop);
            gsap.to(navContainerRef.current, {
                y: 0, // mantém visível
                opacity: 1,
                duration: 0.2,
            });
        }

        lastScrollYRef.current = currentscrollY; // guarda scroll atual
    }, [currentscrollY]); // sincroniza nav com o scroll

    useEffect(() => {
        if(isAudioPlaying) {
            audiElementRef.current.play();
        } else {
            audiElementRef.current.pause();
        }
    }, [isAudioPlaying]);


    return (
        <div
            ref={navContainerRef}
            className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
        >
            <header className="absolute top-1/2 w-full -translate-y-1/2">
                <nav className="flex size-full items-center justify-between p-4">
                    <div className="flex items-center gap-7">
                        <img src="/img/logo.png" alt="logo" className="w-10" />

                        <Button
                            id="product-button"
                            title="Products"
                            rightIcon={<TiLocationArrow />}
                            containerClass="bg-blue-50 flex items-center justify-center gap-1 "
                        />
                    </div>
                        <div className=" flex h-full items-center">
                            <div className="hidden md:block">
                                {navItems.map((item) => (
                                    <a 
                                    key={item} 
                                    href={`#${item.toLowerCase()}`} className="nav-hover-btn">
                                    {item}
                                    </a>
                                ))}
                            </div>
                                <button className="ml-10 flex items-center space-x-0.5 "onClick={toggleAudioIndicator}>
                                    <audio 
                                    ref={audiElementRef}
                                    className="hidden" 
                                    src="/audio/loop.mp3" 
                                    loop/>
                                        {[1,2,3,4].map((bar) =>(
                                            <div 
                                            key={bar}
                                            className={`indicator-line ${isIndicatorActive ? 'active' : ''}`} 
                                            style={{animationDelay: `${bar * 0.1}s`}}
                                            />
                                        ))}
                                </button>
                        </div>
                    <div>

                    </div>
                </nav>
            </header>
        </div>
    );
};

export default NavBar;
