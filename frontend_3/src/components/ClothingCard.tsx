import Image from "next/image";
import styles from "@/styles/Modal.module.css";
import { ClothingItem } from "@/types";

type ClothingCardProps = {
    item: ClothingItem;
    onEdit?: () => void;
};

export default function ClothingCard({ item, onEdit }: ClothingCardProps) {
    return (
        <>
            {onEdit && (
                <button onClick={onEdit} style={{
                    position: "absolute", top: "1.5rem", left: "1.5rem",
                    border: "none", padding: "0.2rem",paddingRight:"0.5rem", paddingLeft:"0.5rem", borderRadius: "4px", cursor: "pointer",
                    backgroundColor: "var(--mantine-color-gray-4)", color: "var(--mantine-color-black)",
                }}>
                    Edit
                </button>
            )}
            <div style={{display:"flex", flexDirection: "column"}}>
                <p style={{
                    fontSize: "1rem",
                    color: "grey", fontStyle: "italic",
                    
                }}>
                    {item.brand}
                </p>
                <h2 style={{ marginTop: "40px", alignSelf:"center" }}>{item.name}</h2>
            </div>
            {item.image && (
                <div style={{ display: "flex", justifyContent: "center" }}><Image
                    src={`http://localhost:1337${item.image.url}`}
                    alt={item.image.alternativeText || item.name}
                    width={200}
                    height={200}
                    style={{ objectFit: "cover", borderRadius: "8px", margin: 10 }}
                /></div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: "0.3rem", margin: "1rem", border: "1px solid #ddd", padding: "1rem", borderRadius: "8px" }}>
                <strong className={styles.leftColumn}>Wears:</strong>
                <p className={styles.rightColumn}>{item.wears_25 ? item.wears_25 : "--"}</p>
                <p className={styles.leftColumn}>Fit:</p>
                <p className={styles.rightColumn}>{item.fit} </p>
                <p className={styles.leftColumn}>Colors:</p>{" "}
                <p className={styles.rightColumn}>{(item.color.join(', '))}</p>
                <p className={styles.leftColumn}>Cost:</p> <p className={styles.rightColumn}>{item.cost}</p>
                <p className={styles.leftColumn}>Cost per Wear: </p>
                <p className={styles.rightColumn}>{item.cost
                    ? (Number(item.cost) / (Number(item.wears_25) || 1)).toFixed(2)
                    : "--"}</p>
            </div>
            {/* <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr 1fr 3fr", rowGap: "1rem", margin: "1rem", border: "1px solid #ddd", padding: "1rem", borderRadius: "8px" }}>
                <p></p><strong className={styles.leftColumn}>Wears:</strong>
                 <p className={styles.rightColumn}>{item.wears_25 ? item.wears_25 : "--"}</p> <p></p>
                <p className={styles.leftColumn}>Fit:</p>
                    <p className={styles.rightColumn}>{item.fit} </p>
                <p className={styles.leftColumn}>Colors:</p>{" "}
                    <p className={styles.rightColumn}>{(item.color.join(', '))}</p>
                <p className={styles.leftColumn}>Cost:</p> <p className={styles.rightColumn}>{item.cost}</p>
                <p className={styles.leftColumn}>Cost per Wear: </p>
                    <p className={styles.rightColumn}>{item.cost
                        ? (Number(item.cost) / (Number(item.wears_25) || 1)).toFixed(2)
                        : "--"}</p>
            </div> */}
        </>
    )
}