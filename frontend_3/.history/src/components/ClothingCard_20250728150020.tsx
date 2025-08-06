import Image from "next/image";

type ClothingFormProps = {
    item: {
        id: number;
        name: string;
        category: string;
        fit: string;
        color: string[];
        wears_25?: number;
        cost?: number;
        image?: { url: string; alternativeText?: string };
    };
    onSuccess: () => void;
    onCancel: () => void;
};

export default function ClothingCard({ item, onEdit }: ClothingCardProps) {
    return (
        <>
            <strong style={{ color: "grey" }}>{selectedItem.category}</strong>
            {onEdit && (
                <button onClick={onEdit} style={{ justifySelf: "right" }}>
                    Edit
                </button>
            )}
            <h2 style={{ marginTop: 10, marginBottom: 10 }}>{item.name}</h2>
            <p style={{ color: "grey", fontStyle: "italic" }}>Number of Wears: {item.wears_25 ? item.wears_25 : 0}</p>
            {item.image && (
                <div style={{ display: "flex", justifyContent: "center" }}><Image
                    src={`http://localhost:1337${item.image.url}`}
                    alt={item.image.alternativeText || item.name}
                    width={200}
                    height={200}
                    style={{ objectFit: "cover", borderRadius: "8px", margin: 10 }}
                /></div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr 1fr 3fr", rowGap: "1rem", margin: "1rem", border: "1px solid #ddd", padding: "1rem", borderRadius: "8px" }}>
                <><strong>Fit:</strong> {item.fit} <br /></>
                <><strong>Colors:</strong>{" "}
                    {(item.color.join(', '))} </><br />
                <><strong>Cost:</strong> {item.cost}</>
                <><strong>Cost per Wear: </strong>
                    {item.cost
                        ? (Number(item.cost) / (Number(item.wears_25) || 1)).toFixed(2)
                        : "—"}
                </>
            </div>
        </>
    )
}