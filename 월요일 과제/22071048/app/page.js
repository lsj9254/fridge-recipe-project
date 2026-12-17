import Link from "next/link";
import { recipes } from "../data/recipes";

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="eyebrow">SMART RECIPE FINDER</div>
      <h1>냉장고 속 재료로<br/><span>오늘의 한 끼</span>를 찾아보세요.</h1>
      <p>남은 식재료를 입력하면 만들 수 있는 요리를 추천해 드립니다.<br/>식재료 낭비는 줄이고, 식탁의 즐거움은 더해 보세요.</p>
      <div className="hero-actions"><Link className="primary" href="/pantry">내 재료 등록하기</Link><Link className="secondary" href="/recipes">레시피 둘러보기</Link></div>
      <div className="hero-art">🥕　🥬　🍅<br/><span>오늘도 냉장고를 알뜰하게!</span></div>
    </section>
    <section className="section">
      <div className="section-heading"><div><span className="eyebrow">HOW IT WORKS</span><h2>이용 방법은 간단해요</h2></div></div>
      <div className="steps">
        <div className="step"><b>01</b><h3>재료 등록</h3><p>냉장고에 남아 있는 재료를 입력해요.</p></div>
        <div className="step"><b>02</b><h3>레시피 추천</h3><p>보유 재료와 일치하는 요리를 찾아요.</p></div>
        <div className="step"><b>03</b><h3>요리 시작</h3><p>필요한 재료와 조리 순서를 확인해요.</p></div>
      </div>
    </section>
    <section className="callout"><div><span className="eyebrow">TODAY'S IDEA</span><h2>버려질 뻔한 재료도<br/>근사한 한 끼가 됩니다.</h2></div><Link href="/recipes" className="text-link">추천 레시피 보기 →</Link></section>
    <p className="muted center">현재 {recipes.length}개의 예시 레시피가 준비되어 있습니다.</p>
  </>;
}
