
export interface ProjectItem {
    id: number;
    title: string;
    description: string;
    skills: string[];
    link?: string
}
export const PROJECTS_DATA: ProjectItem[] = [
    {
        id: 1,
        title: 'Sistema de Gestión de Traslados – Freelance',
        description: 'Sistema de gestión de flotas y monitoreo de unidades para empresas de transporte. Proyecto integral desde el análisis de requerimientos hasta el despliegue.',
        skills: ['Angular','PrimeNg', 'Figma']
    },
    {
        id: 2,
        title: 'Generador de Reportes - Open Source',
        description: 'Colaboración en un proyecto Open Source para la creación de reportes de Servicio Social (UPIICSA/IPN). Enfoque principal fue el análisis de la idea principal del proyecto, la implementación de la UI y la corrección de bugs.',
        skills: ['Angular'],
        link: 'https://github.com/Mik318/reportes-ss-generator',
    }
];