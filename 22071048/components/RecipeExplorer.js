"use client";
import { useEffect, useMemo, useState } from "react";
import { recipes, initialIngredients } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";

export default function RecipeExplorer() {
  const [ingredients, setIngredients] = useState(initialIngredients);
  const [favorites, setFavorites] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedItems = localStorage.getItem("fridge-ingredients");
    const savedFavorites = localStorage.getItem("fridge-favorites");
    if (savedItems) setIngredients(JSON.parse(savedItems));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => { localStorage.setItem("fridge-favorites", JSON.stringify(favorites)); }, [favorites]);

  const categories = ["전체", ...new Set(recipes.map((recipe) => recipe.category))];
  const filtered = useMemo(() => recipes
    .filter((recipe) => category === "전체" || recipe.category === category)
    .filter((recipe) => recipe.name.includes(query.trim()))
    .map((recipe) => ({ recipe, matchCount: recipe.ingredients.filter((item) => ingredients.includes(item)).length }))
    .sort((a, b) => b.matchCount - a.matchCount), [ingredients, query, category]);

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  if (loading) return <div className="panel empty">레시피 데이터를 불러오는 중입니다...</div>;

  return <div>
    <div className="filter-bar">
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="요리 이름 검색" aria-label="요리 이름 검색" />
      <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="카테고리 선택">
        {categories.map((item) => <option key={item}>{item}</option>)}
      </select>
    </div>
    <p className="muted">내 재료 {ingredients.length}개 기준 · 재료가 많이 일치하는 순서로 표시됩니다.</p>
    {filtered.length === 0 ? <div className="panel empty">조건에 맞는 레시피가 없습니다. 검색어나 카테고리를 바꿔 보세요.</div> :
      <div className="recipe-grid">{filtered.map(({ recipe, matchCount }) =>
        <RecipeCard key={recipe.id} recipe={recipe} matchCount={matchCount} totalCount={recipe.ingredients.length}
          isFavorite={favorites.includes(recipe.id)} onFavorite={toggleFavorite} />)}</div>}
    <div className="panel"><b>♥ 즐겨찾기 {favorites.length}개</b><p className="muted">마음에 드는 레시피를 저장해 두고 다시 확인할 수 있습니다.</p></div>
  </div>;
}
