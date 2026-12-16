"use client";
import { useEffect, useState } from "react";
import { initialIngredients } from "@/data/recipes";

export default function PantryManager() {
  const [items, setItems] = useState(initialIngredients);
  const [value, setValue] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("fridge-ingredients");
    if (saved) setItems(JSON.parse(saved));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("fridge-ingredients", JSON.stringify(items));
  }, [items, ready]);

  function addItem(event) {
    event.preventDefault();
    const clean = value.trim();
    if (!clean || items.includes(clean)) return;
    setItems((current) => [...current, clean]);
    setValue("");
  }

  function removeItem(item) {
    setItems((current) => current.filter((name) => name !== item));
  }

  return <section className="panel">
    <h2>내 냉장고 재료</h2>
    <p className="muted">현재 가지고 있는 재료를 등록해 보세요.</p>
    <form className="add-form" onSubmit={addItem}>
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="예: 감자, 버섯, 치즈" aria-label="재료 이름" />
      <button className="primary" type="submit">재료 추가</button>
    </form>
    {!ready ? <p className="empty">저장된 재료를 불러오는 중입니다...</p> :
      items.length === 0 ? <p className="empty">등록된 재료가 없습니다. 재료를 추가해 주세요.</p> :
      <div className="chips">{items.map((item) => <span className="chip" key={item}>{item}<button onClick={() => removeItem(item)} aria-label={`${item} 삭제`}>×</button></span>)}</div>}
    <p className="helper">재료는 이 브라우저에 자동 저장됩니다.</p>
  </section>;
}
