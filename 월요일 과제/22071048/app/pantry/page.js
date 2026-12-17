import PantryManager from "../../components/PantryManager";
export const metadata = { title: "냉장고 재료 관리 | 냉장고 털기" };
export default function PantryPage() {
  return <section className="page">
    <span className="eyebrow">MY FRIDGE</span><h1>냉장고 재료 관리</h1>
    <p className="lead">가지고 있는 식재료를 등록하고, 추천에 활용해 보세요.</p>
    <PantryManager />
  </section>;
}
