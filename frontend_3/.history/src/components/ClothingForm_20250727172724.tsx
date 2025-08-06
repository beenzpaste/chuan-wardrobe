// components/ClothingForm.tsx

import { useState } from "react";

type ClothingFormProps = {
    initialData?: {
        id?: number;
        name: string;
        category: string;
        fit: string;
        color: string[];
        image?: { url: string; alternativeText?: string };
        wears_25?: number;
    };
    category: string;
    onSuccess: () => void;
    onCancel: () => void;
};

export default function ClothingForm({
    initialData,
    category,
    onSuccess,
    onCancel,
}: ClothingFormProps) {
    const [name, setName] = useState(initialData?.name || "");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [color, setColor] = useState(initialData?.color?.join(", ") || "");
    const [fit, setFit] = useState(initialData?.fit || "");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const colorArray = color
            .split(/[\s,]+/)
            .map((c) => c.trim())
            .filter((c) => c.length > 0);

        let imageId: number | null = null;

        if (imageFile) {
            const imgForm = new FormData();
            imgForm.append("files", imageFile);

            const uploadRes = await fetch("http://localhost:1337/api/upload", {
                method: "POST",
                body: imgForm,
            });

            const uploaded = await uploadRes.json();
            imageId = uploaded[0]?.id;
        }

        const clothingData = {
            name,
            category,
            fit,
            color: colorArray,
            wears_25: initialData?.id ? initialData?.wears_25 || 0 : 0,
            ...(imageId ? { image: imageId } : {}),
        };

        const endpoint = initialData?.id
            ? `http://localhost:1337/api/clothing-items/${initialData.id}`
            : `http://localhost:1337/api/clothing-items`;

        const method = initialData?.id ? "PUT" : "POST";

        const res = await fetch(endpoint, {
            method,
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ data: clothingData }),
        });

        if (res.ok) {
            onSuccess();
        } else {
            alert("Failed to submit clothing item.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Name:<br />
                <input value={name} onChange={(e) => setName(e.target.value)} required />
                <br />
            </label>

            <label>
                Fit: <br />
                <select value={fit} onChange={(e) => setFit(e.target.value)} required>
                    <option value="">Choose Fit</option>
                    <option value="Fitted">Fitted</option>
                    <option value="Boxy">Boxy</option>
                    <option value="Oversized">Oversized</option>
                    <option value="Goldilocks">Goldilocks</option>
                </select>
                <br />
            </label>

            <label>
                Colors (comma/space separated):<br />
                <input value={color} onChange={(e) => setColor(e.target.value)} />
                <br />
            </label>

            <label>
                Upload Image:<br />
                <input type="file" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                <br />
            </label>

            <button type="submit">{initialData ? "Update" : "Create"}</button>
            <button type="button" onClick={onCancel}>Cancel</button>
        </form>
    );
}