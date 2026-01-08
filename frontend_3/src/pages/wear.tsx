import { useEffect, useState } from "react";
import dayjs, { Dayjs } from 'dayjs';
import { DatePickerInput } from '@mantine/dates';
import Image from "next/image";
import styles from "@/styles/Wear.module.css";
import Modal from "@/components/Modal";
import ClothingForm from "@/components/ClothingForm";
import ClothingCard from "@/components/ClothingCard";
import { ClothingItem } from "@/types";
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';


type ItemsByCategory = {
  [category: string]: ClothingItem[];
};

export default function Wear() {
  const [itemsByCategory, setItemsByCategory] = useState<ItemsByCategory>({});
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const [dateVal, setDateVal] = useState<string | null>(dayjs().format('YYYY-MM-DD'));
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]);

  const toggleSelect = (item: ClothingItem) => {
    setSelectedItems((prev) =>
      prev.find((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    );
  };

  async function fetchData() {
    try {
      const res = await fetch("http://localhost:1337/api/clothing-items?populate=image");
      const json = await res.json();

      console.log("Clothing item response:", json);


      const items: ClothingItem[] = json.data.map((entry: any) => ({
        ...entry, // Pulls in all raw fields
        color: Array.isArray(entry.color)
          ? entry.color
          : [],
        wears_25: entry.wears_25 || 0, // Assuming wears_25 is a number, adjust if needed
        createDate: entry.createdAt,
        cost: typeof entry.cost === "number" ? entry.cost : "",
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

  const handleSubmit = async () => {
    if (!selectedItems.length) {
      alert("No items selected.");
      return;
    }

    try {
      // 1. Increment wears_25 for each clothing item
      await Promise.all(
        selectedItems.map(async (item) => {
          const res = await fetch(`http://localhost:1337/api/clothing-items/${item.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              data: { wears_25: (item.wears_25 || 0) + 1 },
            }),
          });

          if (!res.ok) {
            console.error(`Failed to update ${item.name}`, await res.text());
          }
        })
      );

      // 2. Check if outfit combo already exists
      const comboIds = selectedItems.map((item) => item.id).sort();
      const comboSignature = comboIds.join("-");

      const comboRes = await fetch("http://localhost:1337/api/outfit-combos");
      const comboJson = await comboRes.json();

      const existingCombo = comboJson.data.find((combo: any) => {
        const comboItemIds = combo.attributes.clothing_items?.data.map((i: any) => i.id).sort();
        return JSON.stringify(comboItemIds) === JSON.stringify(comboIds);
      });

      if (existingCombo) {
        // 3. Increment repeat_25
        await fetch(`http://localhost:1337/api/outfit-combos/${existingCombo.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              repeat_25: (existingCombo.attributes.repeat_25 || 1) + 1,
            },
          }),
        });
      } else {
        // 4. Create new outfit combo
        await fetch("http://localhost:1337/api/outfit-combos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            data: {
              clothing_items: comboIds,
              repeat_25: 1,
            },
          }),
        });
      }

      alert("Outfit logged!");
      setSelectedItems([]);
      fetchData();
    } catch (err) {
      console.error("Submit error:", err);
      alert("Something went wrong while submitting.");
    }
  };


  return (
    <div className={styles.page}>

      <div className={styles.datePickerContainer}>
        <h1 className={styles.mainHeader}>Wear Tracker</h1>
        <DatePickerInput
          label="Pick date"
          style={{ textAlign: "center" }}
          placeholder="Pick date"
          value={dateVal}
          onChange={setDateVal}
        />
      </div>


      {Object.entries(itemsByCategory).map(([category, items]) => (
        <div key={category} className={styles.row}>
          <h2 style={{ fontWeight: "600", fontSize: "1.2rem" }}>{category}</h2>
          <div className={styles.scrollContainer}>

            {items.map((item) => (
              <div
                key={item.id}
                className={`${styles.card} ${selectedItems.find((i) => i.id === item.id) ? styles.selectedCard : ""}`}
                onClick={() => toggleSelect(item)}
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
                  <Image
                    className={styles.logo}
                    src="/shirt.png"
                    alt="empty shirt"
                    width={110}
                    height={110}
                    priority
                  />
                )}
                <p style={{ marginTop: "0.5rem" }}>{item.name}</p>
              </div>
            ))}

            {selectedItem && (
              <Modal onClose={() => {
                setSelectedItem(null);
              }}>
                <ClothingCard
                  item={selectedItem}
                  onEdit={() => { fetchData(); }}
                />
              </Modal>
            )}

          </div>
        </div>
      ))
      }
      <button onClick={handleSubmit} className={styles.submitButton}>
        Submit Outfit
      </button>
    </div >
    
  );
}