export const metadata = { title: "서비스 소개 | 냉장고 털기" };
export default function AboutPage() {
  return <section className="page">
    <span className="eyebrow">ABOUT THE PROJECT</span><h1>냉장고 털기를 소개합니다</h1>
    <p className="lead">식재료 낭비를 줄이고, 매일의 메뉴 고민을 덜어주는 레시피 추천 서비스입니다.</p>
    <div className="panel"><h2>기획 의도</h2><p>냉장고에 남아 있는 재료를 잊어버려 유통기한이 지나거나, 재료가 있어도 어떤 요리를 할지 몰라 새 식재료를 구매하는 문제에서 출발했습니다.</p></div>
    <div className="panel"><h2>핵심 기능</h2><ul className="feature-list"><li>식재료 추가 및 삭제</li><li>보유 재료와 레시피 재료 일치율 계산</li><li>요리 이름 검색과 카테고리 필터</li><li>즐겨찾기 및 브라우저 저장</li><li>로딩 및 검색 결과 없음 상태 표시</li></ul></div>
    <div className="panel"><h2>추천 방식</h2><p>현재 버전은 외부 API 없이 예시 레시피 데이터와 보유 재료를 비교하는 규칙 기반 추천 방식입니다. 각 레시피의 전체 재료 중 사용자가 가진 재료의 비율을 계산해 높은 순서로 정렬합니다. 향후 생성형 AI API를 연결하면 대체 재료나 개인 취향을 반영한 추천으로 확장할 수 있습니다.</p></div>
  </section>;
}
