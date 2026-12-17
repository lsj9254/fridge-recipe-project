import RecipeExplorer from "../../components/RecipeExplorer";
export const metadata = { title: "레시피 추천 | 냉장고 털기" };
export default function RecipesPage() {
  return <section className="page">
    <span className="eyebrow">RECIPE MATCHING</span><h1>오늘의 추천 레시피</h1>
    <p className="lead">보유 재료와 일치하는 재료가 많은 요리를 먼저 보여드립니다.</p>
    <RecipeExplorer />
  </section>;
}
