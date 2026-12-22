import { useState, useEffect } from 'react'
import { Element } from 'react-scroll'

const About = () =>{
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return(
        <Element name="Education" className='relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-16 animated-bg'>
            <div className="gradient-mesh"></div>
            <div className="floating-orbs">
                <div className="orb"></div>
                <div className="orb"></div>
                <div className="orb"></div>
                <div className="orb"></div>
            </div>
            <div className="glowing-dots">
                <div className="glowing-dot"></div>
                <div className="glowing-dot"></div>
                <div className="glowing-dot"></div>
                <div className="glowing-dot"></div>
                <div className="glowing-dot"></div>
            </div>
            <div className="animated-lines">
                <div className="animated-line"></div>
                <div className="animated-line"></div>
                <div className="animated-line"></div>
                <div className="animated-line"></div>
            </div>
            <div className="floating-squares">
                <div className="floating-square"></div>
                <div className="floating-square"></div>
                <div className="floating-square"></div>
                <div className="floating-square"></div>
                <div className="floating-square"></div>
            </div>
            <div className="pulsing-circles">
                <div className="pulsing-circle"></div>
                <div className="pulsing-circle"></div>
                <div className="pulsing-circle"></div>
                <div className="pulsing-circle"></div>
            </div>
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
                <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-l from-transparent via-purple-500/20 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="gradient-text font-family_header2 text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Education
                    </h2>
                    <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className={`max-w-3xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="glass rounded-2xl p-6 sm:p-8 hover:shadow-glow transition-all duration-300">
                        <div className="relative">
                            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                            
                            <div className="space-y-4 sm:space-y-6">
                                <div className="relative flex items-start gap-3 sm:gap-4">
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full border-4 border-background-100 z-10 mt-2 flex-shrink-0"></div>
                                    <div className="flex-1 ml-2">
                                        <div className="text-xs sm:text-sm text-blue-400 font-semibold">2022 - 2025</div>
                                        <div className="text-white font-medium text-sm sm:text-base">
                                            BEng in Computer Science @
                                            <a href="https://hkust.edu.hk/" className='text-blue-400 hover:text-blue-300 transition-colors ml-1 underline decoration-blue-400/50 hover:decoration-blue-300'>
                                                HKUST
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="relative flex items-start gap-3 sm:gap-4">
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full border-4 border-background-100 z-10 mt-2 flex-shrink-0"></div>
                                    <div className="flex-1 ml-2">
                                        <div className="text-xs sm:text-sm text-purple-400 font-semibold">2020 - 2022</div>
                                        <div className="text-white font-medium text-sm sm:text-base">
                                            Higher Diploma in Information Security @
                                            <a href="https://www2.hkuspace.hku.hk/cc/" className='text-purple-400 hover:text-purple-300 transition-colors ml-1 underline decoration-purple-400/50 hover:decoration-purple-300'>
                                                HKUSPACE
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Element>
    )
}

export default About;
