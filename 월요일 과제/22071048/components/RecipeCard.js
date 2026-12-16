"use client";

export default function RecipeCard({ recipe, matchCount, totalCount, isFavorite, onFavorite }) {
  const percent = totalCount ? Math.round((matchCount / totalCount) * 100) : 0;
  return <article className="recipe-card">
    <div className="recipe-emoji">{recipe.emoji}</div>
    <div className="recipe-info">
      <div className="card-top"><span className="tag">{recipe.category}</span><span className="time">⏱ {recipe.time}분</span></div>
      <h3>{recipe.name}</h3>
      <p>{recipe.description}</p>
      <div className="match-row"><span>재료 일치율</span><b>{percent}%</b></div>
      <div className="progress"><span style={{ width: `${percent}%` }} /></div>
      <small>필요 재료: {recipe.ingredients.join(", ")}</small>
      <button className="favorite" onClick={() => onFavorite(recipe.id)}>{isFavorite ? "♥ 즐겨찾기" : "♡ 즐겨찾기"}</button>
    </div>
  </article>;
}
