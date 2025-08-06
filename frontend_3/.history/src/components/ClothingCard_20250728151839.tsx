import Image from "next/image";

type ClothingCardProps = {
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
    onEdit?: () => void;
};

export default function ClothingCard({ item, onEdit }: ClothingCardProps) {
    return (
        <>
            {onEdit && (
                <button onClick={onEdit} style={{ 
                    position: "absolute", top: "1.5rem", left: "1.5rem",
                    border: "none", padding: "0.5rem", borderRadius:"4px", cursor: "pointer" }}>
                    Edit
                </button>
            )}
            <h2 style={{ marginTop: "40px", marginBottom: 10 }}>{item.name}</h2>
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
                <p></p><strong>Wears:</strong> <p></p> {item.wears_25 ? item.wears_25 : "—"} <br />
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