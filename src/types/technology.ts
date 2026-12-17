export interface technology { 
    id: number;
    name: string;
    category: TechnologyCategory;
    icon: string;
    color?: string;
}

export type TechnologyCategory =
    | "Programming Language"
    | "Frontend"
    | "Backend"
    | "Database"
    | "Dev Tools & Platform";