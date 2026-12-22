import { useState, useEffect } from 'react'
import { Element } from 'react-scroll'

const About = () =>{
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return(
        <Element name="About" className='relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-16 animated-bg'>
            {/* Dynamic Background Elements */}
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
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
                <div className="absolute bottom-0 right-0 w-full h-1 bg-gradient-to-l from-transparent via-purple-500/20 to-transparent"></div>
            </div>

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="gradient-text font-family_header2 text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        About Me
                    </h2>
                    <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
                </div>

                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    {/* About Me Card */}
                    <div className="glass rounded-2xl p-6 sm:p-8 hover:shadow-glow transition-all duration-300">
                        <h3 className="font-family_header2 text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                            Who I Am
                        </h3>
                        <p className="font-family_body2 text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">
                            Hi there! I am Rudy, an AI engineer and software engineer with a strong foundation in computer science and a passion for building innovative solutions.
                            Feel free to look around to know more about me!
                        </p>
                        
                        {/* Skills & Languages */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>
                                        <path d="m2.165 15.803.02-.004c1.83-.363 2.948-.842 3.468-1.105A9.06 9.06 0 0 0 8 15c4.418 0 8-3.134 8-7s-3.582-7-8-7-8 3.134-8 7c0 1.76.743 3.37 1.97 4.6a10.437 10.437 0 0 1-.524 2.318l-.003.011a10.722 10.722 0 0 1-.244.637c-.079.186.074.394.273.362a21.673 21.673 0 0 0 .693-.125zm.8-3.108a1 1 0 0 0-.287-.801C1.618 10.83 1 9.468 1 8c0-3.192 3.004-6 7-6s7 2.808 7 6c0 3.193-3.004 6-7 6a8.06 8.06 0 0 1-2.088-.272 1 1 0 0 0-.711.074c-.387.196-1.24.57-2.634.893a10.97 10.97 0 0 0 .398-2z"/>
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-semibold text-white text-sm sm:text-base">Languages</div>
                                    <div className="text-gray-400 text-sm sm:text-base">Cantonese, English, Mandarin</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M3.05 3.05a7 7 0 0 0 0 9.9.5.5 0 0 1-.707.707 8 8 0 0 1 0-11.314.5.5 0 0 1 .707.707zm2.122 2.122a4 4 0 0 0 0 5.656.5.5 0 1 1-.708.708 5 5 0 0 1 0-7.072.5.5 0 0 1 .708.708zm5.656-.708a.5.5 0 0 1 .708 0 5 5 0 0 1 0 7.072.5.5 0 1 1-.708-.708 4 4 0 0 0 0-5.656.5.5 0 0 1 0-.708zm2.122-2.12a.5.5 0 0 1 .707 0 8 8 0 0 1 0 11.313.5.5 0 0 1-.707-.707 7 7 0 0 0 0-9.9.5.5 0 0 1 0-.707zM10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>
                                    </svg>
                                </div>
                                <div>
                                    <div className="font-semibold text-white text-sm sm:text-base">Interests</div>
                                    <div className="text-gray-400 text-sm sm:text-base">Singing, Music Production, Workout</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Education Timeline */}
                    <div className="glass rounded-2xl p-6 sm:p-8 hover:shadow-glow transition-all duration-300">
                        <h3 className="font-family_header2 text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                            Education Path
                        </h3>
                        <div className="relative">
                            {/* Timeline line */}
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
                                
                                <div className="relative flex items-start gap-3 sm:gap-4">
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-pink-500 rounded-full border-4 border-background-100 z-10 mt-2 flex-shrink-0"></div>
                                    <div className="flex-1 ml-2">
                                        <div className="text-xs sm:text-sm text-pink-400 font-semibold">2020</div>
                                        <div className="text-white font-medium text-sm sm:text-base">
                                            Hong Kong Diploma of Secondary Education Examination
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