import { useEffect, useRef } from 'react';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Typed from 'typed.js';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowUpRight, ChevronDownCircleIcon, FileBadge2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ScrollSpyHud } from './ScrollSpyHud';


const toolsColor = {
  "html": 'bg-orange-600 text-primary',
  "css": 'bg-blue-500 text-primary',
  "scss": 'bg-purple-500',
  "javaScript": 'bg-yellow-400 text-secondary',
  "react": 'bg-blue-600 text-primary',
  "next": 'bg-primary-foreground text-primary',
  "tailwind": 'bg-sky-500 text-secondary',
  "vite": 'bg-purple-800 text-primary',
  "typescript": 'bg-blue-500',
  "node.js": 'bg-green-500 text-secondary',
  "mongodb": 'bg-green-500 text-secondary',
  "mysql": 'bg-blue-500',
  "postgresql": 'bg-blue-500 text-secondary',
  "docker": 'bg-blue-500 text-secondary',
  "vsix": 'bg-blue-600',
  "php": 'bg-purple-700 text-primary',
  "trpc": 'bg-popover-foreground text-blue-600',
  "turbo": 'bg-red-600 text-primary',
  "zerodb": 'bg-primary text-primary-foreground',
}

const Home = () => {
  const el = useRef(null);
  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ['Designer', 'Developer', 'Programmer', 'Thinker', 'Engineer', 'Creator', 'Freelancer'],
      showCursor: false,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  const today = new Date();
  const experience = today.getFullYear() - 2021;

  return (
    <main className="overflow-x-hidden">
      <ScrollSpyHud />
      <section id='home' className="relative min-h-screen w-screen bg-cover bg-center bg-fixed bg-[url('/images/codingman2.jpg')]">
        <div className="absolute top-0 bottom-0 bg-primary-foreground/80 backdrop-blur-xs w-full min-h-screen"></div>
        <div className="text-center px-[0.6px] absolute w-[95%] h-full flex justify-center items-center flex-col">
          <h1 className="text-5xl md:text-6xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block" data-aos="slide-down">Hi, I am Victor</h1>
          <div className="text-2xl md:text-3xl mt-2 text-secondary-foreground/80" data-aos="slide-up">
            <span className="" ref={el}></span>
            <span className="animate-caret-blink">|</span>
          </div>
        </div>
      </section>

      <section id="about" className="px-2 sm:px-4 py-24 moving-grid bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_0.7px,transparent_1px)] bg-[size:290px_260px] bg-repeat">
        <div className="text-3xl md:text-5xl text-center relative flex flex-col justify-center items-center gap-1">
          <h2>A LITTLE <span className="bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block">ABOUT</span> ME</h2>
          <span className="h-0.5 max-w-md min-w-sm bg-gradient-to-r py-0.5 from-blue-600 to-pink-600 opacity-50"></span>
          <span className="max-sm:hidden absolute rounded-full rounded-tr-none size-7 bg-gradient-to-r from-blue-500 to-pink-500 -top-2 right-[18.5%]" data-aos="flip-up"></span>
        </div>
        <div className="text-sm sm:text-md text-center mt-5 text-secondary-foreground/80 max-w-3xl mx-auto" data-aos="fade-up">
          <p>
            A Software Engineer with {experience}+ years experience that doesn't just build for clients but for other developers.
            He loves making an impact on any project, building products that are not just functional but also user friendly. A developer that is always eager to learn new technologies and improve on existing ones. A developer that loves to solve problems and make things work.
            A developer that loves to work in a team and also loves to work alone. A developer that is always ready to take on new challenges and learn new things.
          </p>
        </div>

        <div className="mt-5">
          <p className='text-center text-2xl'>I also offer amazing things to clients.</p>
        </div>

        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10 mb-10">
          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">Lightning-Fast Development</CardTitle>
            </CardHeader>
            <CardContent className='text-right font-aladin' data-aos="slide-left" data-aos-delay="200">
              Accelerate Your Vision into Reality
            </CardContent>
          </Card>

          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">Performance and Scalability</CardTitle>
            </CardHeader>
            <CardContent className='text-right' data-aos="slide-left" data-aos-delay="200">
              Built to Grow with Your Business
            </CardContent>
          </Card>

          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">Seamless User Experience (UX)</CardTitle>
            </CardHeader>
            <CardContent className='text-right' data-aos="slide-left" data-aos-delay="200">
              Intuitive and Engaging Interfaces
            </CardContent>
          </Card>

          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">Robust Back-End Architecture</CardTitle>
            </CardHeader>
            <CardContent className='text-right' data-aos="slide-left" data-aos-delay="200">
              Secure and Reliable Back-End
            </CardContent>
          </Card>

          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">Modern Tech Stack Expertise</CardTitle>
            </CardHeader>
            <CardContent className='text-right' data-aos="slide-left" data-aos-delay="200">
              Leveraging the Latest Technology
            </CardContent>
          </Card>

          <Card className="bg-transparent border border-primary/30 shadow-md shadow-accent-foreground/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-2xl sm:text-3xl bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text inline-block"
                data-aos="slide-right">API Integration and Development</CardTitle>
            </CardHeader>
            <CardContent className='text-right' data-aos="slide-left" data-aos-delay="200">
              Effortless Integration and Connection
            </CardContent>
          </Card>
        </div>
      </section>

      <section id='portfolio' >

        <div className="relative h-[60vh] bg-center bg-cover pt-20 bg-fixed bg-[url('/images/codinghand.jpg')]">
          <div>
            <div className="absolute top-0 h-[60.4vh] w-full z-0  bg-gradient-to-b from-background/60 to-black"></div>
            <div className="absolute w-full flex flex-col justify-center items-center">
              <div className="px-2 mb-2">
                <h2 className="text-xl text-center">Want to know more about me and my experience?</h2>
              </div>
              <div className="flex gap-2">
                <Button asChild>
                  <a
                    href="https://github.com/Victor-Okenwa"
                    className='text-secondary-foreground bg-gradient-to-r from-blue-700 to-pink-600'
                    data-aos="slide-right"
                    target='_blank'
                    rel="noopener">
                    <FontAwesomeIcon icon={faGithub} />
                    View GitHub
                  </a>
                </Button>

                <Button
                  asChild
                  variant={"outline"}
                  className="cursor-pointer bg-transparent outline-2"
                  data-aos="slide-left">
                  <a
                    href="https://drive.google.com/file/d/1W1U2qgN6Ej9n2ri3Iyf3rLS7I0EU1dQg/view?usp=sharing"
                    download="My Resume (Victor Okenwa).pdf"
                    className='flex items-center gap-2 text-secondary-foreground'
                    target='_blank'
                    rel="noopener">
                    <FileBadge2 />
                    View CV
                  </a>
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                  </DialogTrigger>

                  <DialogContent className="max-w-3xl w-full bg-black/80">
                    <DialogHeader>
                      <DialogTitle>My Resume</DialogTitle>
                      <DialogDescription className='sr-only'>my resume</DialogDescription>
                    </DialogHeader>

                    <div className="h-60vh overflow-y-auto">
                      <object
                        data="/My Resume (Victor Okenwa).pdf"
                        type="application/pdf"
                        width="100%"
                        height="100px"
                      >
                        <p>
                          Your browser does not support PDFs. <br />
                          <a href="your-document.pdf">Download the PDF</a> instead.
                        </p>
                      </object>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>

          <ChevronDownCircleIcon className="up-down-continuous absolute rounded-full bottom-0 left-[45%] md:left-[47.98%] size-10 md:size-16" />
        </div>

        <div className="w-full max-w-6xl mx-auto pt-16 pb-32 px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-blue-400 font-medium mb-2">Selected Work</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
                Flagship Projects
              </h2>
            </div>
            <p className="text-sm text-secondary-foreground/60 max-w-md">
              Production systems, developer tooling, and interactive platforms engineered for performance and real-world use.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {/* Flagship 1: Next Oral */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 hover:border-white/20 transition-colors">
              <div className="lg:col-span-6 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <img
                  src="/images/next-oral.png"
                  className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  alt="Next Oral dental clinic management platform"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
                    Full-Stack SaaS
                  </span>
                  <span className="text-xs text-secondary-foreground/50">Production</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">Next Oral</h3>

                <div className="space-y-2.5 text-sm text-secondary-foreground/75 leading-relaxed">
                  <p>
                    <strong className="text-white/90 font-medium">Problem:</strong> Dental clinics needed a unified system to replace fragmented spreadsheets for bookings, patient records, treatments, and billing.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Architecture:</strong> Built as a type-safe monorepo with Next.js, tRPC, and ZeroDB, containerized with Docker and served behind Caddy.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Outcome:</strong> Streamlined end-to-end clinic operations with real-time scheduling and reliable payment tracking.
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap pt-1">
                  {['TypeScript', 'Next.js', 'tRPC', 'Docker', 'ZeroDB', 'Turborepo', 'Caddy'].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-secondary-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button asChild className="rounded-full bg-white text-black hover:bg-white/90 px-6">
                    <a target="_blank" rel="noopener" href="https://nextoral.com" className="flex items-center gap-1.5">
                      Visit Website <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>

            {/* Flagship 2: Code To Play */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 hover:border-white/20 transition-colors">
              <div className="lg:col-span-6 lg:order-2 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <img
                  src="/images/code-to-play.jpg"
                  className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  alt="Code To Play VS Code extension"
                />
              </div>

              <div className="lg:col-span-6 lg:order-1 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-pink-400 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full">
                    Developer Tooling
                  </span>
                  <span className="text-xs text-secondary-foreground/50">Open VSX</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">Code To Play</h3>

                <div className="space-y-2.5 text-sm text-secondary-foreground/75 leading-relaxed">
                  <p>
                    <strong className="text-white/90 font-medium">Problem:</strong> Developers lose focus switching contexts during short breaks, while long coding sessions can feel monotonous.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Architecture:</strong> A VS Code extension tracking editor line-count milestones to unlock embedded mini-games and local high-score state inside the IDE.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Outcome:</strong> Published on Open VSX, turning every 100 lines of code into 5 earned game plays without leaving the editor.
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap pt-1">
                  {['TypeScript', 'JavaScript', 'HTML', 'VSIX'].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-secondary-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 flex-wrap pt-2">
                  <Button asChild className="rounded-full bg-white text-black hover:bg-white/90 px-6">
                    <a target="_blank" rel="noopener" href="https://open-vsx.org/extension/morse-code/code-to-play" className="flex items-center gap-1.5">
                      Marketplace <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full bg-transparent border-white/20 hover:bg-white/10 px-6">
                    <a target="_blank" rel="noopener" href="https://github.com/Victor-Okenwa/code-to-play">
                      Source Code
                    </a>
                  </Button>
                </div>
              </div>
            </article>

            {/* Flagship 3: How the Internet Works */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-7 hover:border-white/20 transition-colors">
              <div className="lg:col-span-6 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                <img
                  src="/images/how-the-internet-works.png"
                  className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  alt="How the Internet Works interactive network visualizer"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full">
                    Interactive Education
                  </span>
                  <span className="text-xs text-secondary-foreground/50">Web App</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">How the Internet Works</h3>

                <div className="space-y-2.5 text-sm text-secondary-foreground/75 leading-relaxed">
                  <p>
                    <strong className="text-white/90 font-medium">Problem:</strong> Networking concepts like packet routing, IP addressing, and binary conversion are abstract and hard to grasp from static text.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Architecture:</strong> Built with React, TypeScript, and Vite to render step-by-step data movement across networks alongside live IP/MAC-to-binary converters.
                  </p>
                  <p>
                    <strong className="text-white/90 font-medium">Outcome:</strong> Gives learners an interactive visual sandbox to inspect how packets and addresses behave in real time.
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap pt-1">
                  {['TypeScript', 'React', 'Vite', 'Tailwind CSS'].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md text-xs bg-white/5 border border-white/10 text-secondary-foreground/80">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 flex-wrap pt-2">
                  <Button asChild className="rounded-full bg-white text-black hover:bg-white/90 px-6">
                    <a target="_blank" rel="noopener" href="https://how-the-internet-works.vercel.app" className="flex items-center gap-1.5">
                      Live Demo <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full bg-transparent border-white/20 hover:bg-white/10 px-6">
                    <a target="_blank" rel="noopener" href="https://github.com/Victor-Okenwa/network-explorer">
                      Source Code
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          </div>

          {/* Other Notable Projects */}
          <div className="mt-20">
            <h3 className="text-xl font-semibold text-white mb-6">More Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-white">React Smart Snippets</h4>
                    <span className="text-[11px] text-secondary-foreground/50">VSIX</span>
                  </div>
                  <p className="text-sm text-secondary-foreground/70 mb-4">
                    Context-aware React & Next.js component and hook snippets built to speed up everyday IDE workflows.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <a target="_blank" rel="noopener" href="https://open-vsx.org/extension/morse-code/react-next-js-smart-snippets" className="text-blue-400 hover:underline flex items-center gap-1">
                    Marketplace <ArrowUpRight className="size-3.5" />
                  </a>
                  <a target="_blank" rel="noopener" href="https://github.com/Victor-Okenwa/react-next-js-snippets" className="text-secondary-foreground/70 hover:text-white">
                    Source
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-white">Crypto To Cash</h4>
                    <span className="text-[11px] text-secondary-foreground/50">Next.js</span>
                  </div>
                  <p className="text-sm text-secondary-foreground/70 mb-4">
                    Real-time converter for ETH, BTC, and BNB into fiat currencies (GHS, EUR, USD, NGN) powered by CoinGecko API.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <a target="_blank" rel="noopener" href="https://crypto-to-cash-sigma.vercel.app/" className="text-blue-400 hover:underline flex items-center gap-1">
                    Live Demo <ArrowUpRight className="size-3.5" />
                  </a>
                  <a target="_blank" rel="noopener" href="https://github.com/Victor-Okenwa/crypto-to-cash" className="text-secondary-foreground/70 hover:text-white">
                    Source
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium text-white">Everno</h4>
                    <span className="text-[11px] text-secondary-foreground/50">Next.js</span>
                  </div>
                  <p className="text-sm text-secondary-foreground/70 mb-4">
                    Minimalist data visualization dashboard focused on clarity and essential analytics without clutter.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <a target="_blank" rel="noopener" href="https://everno.vercel.app/" className="text-blue-400 hover:underline flex items-center gap-1">
                    Live Demo <ArrowUpRight className="size-3.5" />
                  </a>
                  <a target="_blank" rel="noopener" href="https://github.com/Victor-Okenwa/everno" className="text-secondary-foreground/70 hover:text-white">
                    Source
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Home;