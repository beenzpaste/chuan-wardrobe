import React, { useEffect, useState } from "react";
import styles from "@/styles/Collection.module.css"; // adjust path as needed

type Item = {
  id: number;
  name: string;
  image: string;
  category: string;
  color: string;
  fit: string;
  wears_25: number; 
};

async function getData(): Promise<Item[]> {
  const res = await fetch("http://localhost:1337/api/clothing-items");
  const json = await res.json();
  return json.data as Item[];
}

export default function Collection() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    getData().then(setItems);
  }, []);

  const clothingCollection = items.reduce<Record<string, Item[]>>((group, item) => {
    if (!group[item.category]) {
      group[item.category] = [];
    }
    group[item.category].push(item);
    return group;
  }, {});

  return (
    <div className={styles.page}>
      <div className={styles.row}>
        
        {Object.entries(clothingCollection).map(([category, items]) => (
          <div key={category}>
            <h2>{category}</h2>
            
            <div className={styles.scrollContainer}>
              {items.map(item => (
                <div key={item.id} className={styles.card}>
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}