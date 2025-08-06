// types.ts

export type ClothingItem = {
    id: number;
    name: string;
    category: string;
    image?: {
        url: string;
        alternativeText?: string;
    };

    createdAt: string;
    cost?: number;

    color: string[];
    fit: string;

    wears_25: number;

    [key: string]: any; // 👈 allow dynamic new fields

    // Any new fields go here later!
};