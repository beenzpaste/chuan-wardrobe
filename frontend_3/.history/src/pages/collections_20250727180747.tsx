import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "@/styles/Collection.module.css"; // or change to collection.module.css
import Modal from "@/components/Modal";
import ClothingForm from "@/components/ClothingForm";

type ClothingItem = {
    id: number;
    name: string;
    category: string;
    fit: string;
    color: string[];
    wears_25: number;
    createDate: string;
    image: {
        url: string;
        alternativeText?: string;
    };
};

type ItemsByCategory = {
    [category: string]: ClothingItem[];
};

export default function Collections() {
    const [itemsByCategory, setItemsByCategory] = useState<ItemsByCategory>({});
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
    const [showFormForCategory, setShowFormForCategory] = useState<string | null>(null);
    const [editMode, setEditMode] = useState(false);

    async function fetchData() {
        try {
            const res = await fetch("http://localhost:1337/api/clothing-items?populate=image");
            const json = await res.json();

            console.log("Clothing item response:", json);


            const items: ClothingItem[] = json.data.map((entry: any) => ({
                id: entry.id,
                name: entry.name,
                category: entry.category,
                fit: entry.fit,
                color: Array.isArray(entry.color)
                    ? entry.color
                    : [],
                wears_25: entry.wears_25 || 0, // Assuming wears_25 is a number, adjust if needed
                createDate: entry.createdAt,
                image: entry.image?.url
                    ? {
                        url: entry.image.url,
                        alternativeText: entry.image.alternativeText || entry.name,
                    }
                    : undefined,
            }));

            const grouped = items.reduce((groups: ItemsByCategory, item) => {
                const cat = item.category || "Uncategorized";
                if (!groups[cat]) groups[cat] = [];
                groups[cat].push(item);
                return groups;
            }, {});

            setItemsByCategory(grouped);
        } catch (err) {
            console.error("Failed to fetch items:", err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <p className="p-4">Loading...</p>;

    return (
        <div className={styles.page}>

            <h1 style={{ fontWeight: "600", fontSize: "2rem", paddingLeft: "1rem" }}>My Collection</h1>

            {Object.entries(itemsByCategory).map(([category, items]) => (
                <div key={category} className={styles.row}>
                    <h2 style={{ fontWeight: "600", fontSize: "1.2rem", paddingLeft: "1rem" }}>{category}</h2>
                    <div className={styles.scrollContainer}>

                        <div
                            className={styles.card}
                            onClick={() => setShowFormForCategory(category)}
                            style={{ fontSize: "2rem", fontWeight: "bold", justifyContent: "center", cursor: "pointer" }}
                        >
                            +
                        </div>

                        {items.map((item) => (
                            <div
                                key={item.id}
                                className={styles.card}
                                onClick={() => setSelectedItem(item)}
                                style={{ cursor: "pointer" }}
                            >
                                {item.image ? (
                                    <Image
                                        src={`http://localhost:1337${item.image.url}`}
                                        alt={item.image.alternativeText || item.name}
                                        width={120}
                                        height={120}
                                        style={{ objectFit: "cover", borderRadius: "8px" }}
                                    />
                                ) : (
                                    <div
                                        style={{
                                            width: "120px",
                                            height: "120px",
                                            backgroundColor: "#eee",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            borderRadius: "8px",
                                            fontSize: "0.8rem",
                                            color: "#666",
                                        }}
                                        role="img"
                                        aria-label="No image available"
                                    >
                                        No Image
                                    </div>
                                )}
                                <p style={{ marginTop: "0.5rem" }}>{item.name}</p>
                            </div>
                        ))}

                        {selectedItem && (
                            <Modal onClose={() => setSelectedItem(null)}>
                                setEditMode(null);
                                <strong style={{ color: "grey" }}>{selectedItem.category}</strong>
                                <button onClick={() => setEditMode(true)} style={{ justifySelf: "right" }}>Edit</button>
                                <h2 style={{ marginTop: 10, marginBottom: 10 }}>{selectedItem.name}</h2>
                                <h3 style={{ color: "grey", fontStyle: "italic" }}>Number of Wears: {selectedItem.wears_25 ? selectedItem.wears_25 : 0}</h3>
                                {selectedItem.image && (
                                    <div style={{ display: "flex", justifyContent: "center" }}><Image
                                        src={`http://localhost:1337${selectedItem.image.url}`}
                                        alt={selectedItem.image.alternativeText || selectedItem.name}
                                        width={200}
                                        height={200}
                                        style={{ objectFit: "cover", borderRadius: "8px", margin: 10 }}
                                    /></div>
                                )}
                                <h3>Item Info:</h3>
                                <div style={{ margin: "1rem" }}>
                                    <strong>Fit:</strong> {selectedItem.fit} <br />
                                    <strong>Colors:</strong>{" "}
                                    {(selectedItem.color.join(', '))}
                                </div>
                            </Modal>
                        )}

                        {editMode && selectedItem && (
                            <div className={styles.modal}>
                                <ClothingForm
                                    initialData={selectedItem}
                                    category={selectedItem.category}
                                    onSuccess={() => {
                                        setEditMode(false);
                                        setSelectedItem(null);
                                        fetchData(); // reload from server
                                    }}
                                    onCancel={() => setEditMode(false)}
                                />
                            </div>
                        )}

                        {showFormForCategory && (
                            <Modal onClose={() => setShowFormForCategory(null)}>
                                <ClothingForm
                                    initialData={undefined}
                                    category={showFormForCategory}
                                    onSuccess={() => {
                                        setEditMode(false);
                                        setSelectedItem(null);
                                        fetchData(); // reload from server
                                    }}
                                    onCancel={() => setEditMode(false)}
                                />
                            </Modal>
                        )}

                    </div>
                </div>
            ))}
        </div>
    );
}