// types.ts

export type ClothingItem = {
    id: number;
    documentId: string;
    name: string;
    brand: string;
    category: string;
    image?: {
        url: string;
        alternativeText?: string;
    };

    createdAt: string;
    cost?: number;

    // Shallow fields
    color: string[];
    fit?: string;

    wears_25: number;

    [key: string]: any; // 👈 allow dynamic new fields

    // Any new fields go here later!
};