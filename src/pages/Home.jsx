import { BriefcaseBusiness, CircleHelp } from "lucide-react";
import { TypeWriter, ButtonLink, Image, Github, Instagram, Linkedin, Envelop } from "@components/ui";
import { Social } from "@components/common";
import user from "@assets/user.webp";

function Home(){    
    const redesSociais = [
        {
            icon: Envelop,
            id: "email-link",
            href: "mailto:dev.everaldomartins@gmail.com",
            label: "E-mail"
        },
        {
            icon: Github,
            id: "github-link",
            href: "https://github.com/dev-emartins",
            label: "GitHub"
        },
        {
            icon: Linkedin,
            id: "linkedin-link",
            href: "https://www.linkedin.com/in/everaldomartins",
            label: "LinkedIn"
        },
        {
            icon: Instagram,
            id: "instagram-link",
            href: "https://www.instagram.com/dev_emartins",
            label: "Instagram"
        }
    ];

    const aboutMe = [
        "Desenvolvedor Backend",
        "Desenvolvedor Frontend",
        "Desenvolvedor Full Stack",
        "Engenheiro de Softwares"
    ];
    return (
        <section className="w-full max-w-7xl flex flex-col-reverse lg:flex-row items-center justify-center gap-3 px-5 py-8 sm:px-8 md:py-16">
            <div className="w-full lg:w-3/5 pt-3">
                <h4 className="text-base md:text-xl font-normal font-sans px-3 py-1">
                    Olá! Bem-vindo(a), meu nome é
                </h4>
                <h2 className="text-4xl md:text-7xl font-bold font-sans p-3">
                    Everaldo Martins
                </h2>
                <h4 className="w-full md:w-xl flex justify-start items-center p-4">
                    <TypeWriter 
                        texts={ aboutMe }
                        prefix="root@dem:/#"
                        cursor="█"
                        className="text-2xl"
                        prefixClassName="font-bold"
                        textClassName="font-medium"
                        cursorClassName="text-xl"
                    />
                </h4>
                <div className="w-full p-4 flex justify-center lg:justify-start gap-4">
                    {redesSociais.map(item => (
                        <Social id={ item.id } label={ item.label } icon={ item.icon } link={ item.href } />
                    ))}                          
                </div>
                <div className="w-full p-4 flex justify-center lg:justify-start items-center gap-4">
                    <ButtonLink 
                        icon={ CircleHelp } 
                        text="Saiba mais" 
                        link="/about" 
                    />
                    <ButtonLink
                        icon={BriefcaseBusiness}
                        text="Aberto a oportunidades"
                        link="/contact"
                        variant="outline"
                    />
                </div>
            </div>
            <div className="w-full lg:w-2/5 pt-3 flex justify-center items-center">                
                <Image 
                    className="w-full p-0 drop-shadow-xl drop-shadow-button/10" 
                    classNameFigure="w-11/12 max-w-[80%] block overflow-hidden"
                    src={ user } 
                    alt="DEM Desenvolvedor Everaldo Martins" 
                />
            </div>
        </section>
    );
}

export default Home;