// components/ClothingForm.tsx

import { useState } from "react";
import { ClothingItem } from "@/types";

type ClothingFormProps = {
    initialData?: ClothingItem;
    category: string;
    onSuccess: () => void;
};

export default function ClothingForm({
    initialData,
    category,
    onSuccess,
}: ClothingFormProps) {
    const [name, setName] = useState(initialData?.name || "");
    const [brand, setBrand] = useState(initialData?.brand || "");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [color, setColor] = useState(initialData?.color?.join(", ") || "");
    const [fit, setFit] = useState(initialData?.fit || undefined);
    const [cost, setCost] = useState(initialData?.cost ?? "");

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
            imageId = uploaded[0]?.documentId;
        }

        const clothingData = {
            name,
            brand,
            category,
            fit,
            color: colorArray,
            wears_25: initialData?.documentId ? initialData?.wears_25 || 0 : 0,
            ...(imageId ? { image: imageId } : {}),
            cost,
        };

        const endpoint = initialData?.documentId
            ? `http://localhost:1337/api/clothing-items/${initialData.documentId}`
            : `http://localhost:1337/api/clothing-items`;

        const method = initialData?.documentId ? "PUT" : "POST";

        const res = await fetch(endpoint, {
            method,
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ data: clothingData }),
        });

        // debug
        console.log("Sending payload:", JSON.stringify({ data: clothingData }, null, 2));
        console.log("Sending", method, "to", endpoint);
        console.log("Payload:", clothingData);

        if (res.ok) {
            onSuccess();
        } else {
            alert("Failed to submit clothing item.");
        }
    };

    const handleDelete = async () => {
        if (!initialData) return;
        const confirmed = window.confirm("Are you sure you want to delete this item?");
        if (!confirmed) return;

        try {
            const res = await fetch(`http://localhost:1337/api/clothing-items/${initialData.documentId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                onSuccess(); // Refresh the data and close modal
            } else {
                const errText = await res.text();
                console.error("Failed to delete item:", res.status, errText);
                alert("Delete failed. Please check permissions or logs.");
            }
        } catch (err) {
            console.error("Error deleting item:", err);
            alert("Delete failed due to network or code error.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    Name: <br />
                    <input type="text" name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required style={{ width: "100%", backgroundColor: "#f2f2f2", marginTop: "0.2rem", border: "none", padding: "0.2rem 0.4rem", borderRadius: "3px" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    Brand: <br />
                    <input type="text" name="name"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        style={{ width: "100%", backgroundColor: "#f2f2f2", marginTop: "0.2rem", border: "none", padding: "0.2rem 0.4rem", borderRadius: "3px" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    Upload Image: <br />
                    <input type="file" name="image"
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setImageFile(e.target.files[0]);
                            }
                        }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    Colors (separate with spaces or commas): <br />
                    <input type="text" name="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        placeholder="e.g. white blue, green"
                        style={{ width: "100%", backgroundColor: "#f2f2f2", marginTop: "0.2rem", border: "none", padding: "0.2rem 0.4rem", borderRadius: "3px" }}
                    />
                </label>
            </div>
            <div style={{ marginBottom: "1rem" }}>
                <label>
                    Fit: <br />
                    <select name="fit"
                        value={fit}
                        onChange={(e) => setFit(e.target.value)}
                        style={{ width: "100%", marginTop: "0.2rem", backgroundColor: "#f2f2f2", border: "none", padding: "0.2rem", borderRadius: "3px" }}
                    >
                        <option value="">-- Choose fit --</option>
                        <option value="Fitted">Fitted</option>
                        <option value="Boxy">Boxy</option>
                        <option value="Oversized">Oversized</option>
                        <option value="Goldilocks">Goldilocks</option>
                    </select>
                </label>
            </div>
            <div>
                <label>
                    Cost: <br />
                    <input type="number" name="cost"
                        value={cost}
                        onChange={(e) => setCost(Number(e.target.value))}
                        style={{ width: "100%", backgroundColor: "#f2f2f2", marginTop: "0.2rem", border: "none", padding: "0.2rem 0.4rem", borderRadius: "3px" }}
                    />
                </label>
            </div>
            <button type="submit" style={{ marginTop: "1rem", backgroundColor: "#f2f2f2", padding: "0.5rem 1rem", borderRadius: "4px", border: "none" }}>
                Submit
            </button>
            {initialData && (
                <button type="button" onClick={handleDelete} style={{ marginLeft: "1rem", backgroundColor: "#780606", color: 'white', padding: "0.5rem 1rem", borderRadius: "4px", border: "none" }}>
                    Delete
                </button>
            )}
        </form>
    );
}