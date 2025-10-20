import PersonIcon from '../assets/icons/users.svg'
import SkillsIcon from '../assets/icons/terminal-2.svg'
import WorkIcon from '../assets/icons/briefcase.svg'

export interface CardData {
    Icon: any,
    title: string,
    description: string,
}

export const cardData: CardData[] = [
    {
        Icon: PersonIcon,
        title: "Sobre mí",
        description: "Ingeniero mexicano de 24 años. Transformo requerimientos complejos en interfaces intuitivas.",
    },
    {
        Icon: SkillsIcon,
        title: "Skills",
        description: "Angular • TypeScript • Tailwind • Astro • HTML/CSS • JavaScript • Git",
    },
    {
        Icon: WorkIcon,
        title: "1+ años",
        description: "Desarrollando soluciones front-end para empresas y sector educativo",
    },
]