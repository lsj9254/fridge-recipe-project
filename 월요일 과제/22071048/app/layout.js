import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "냉장고 털기 | AI 레시피 추천",
  description: "냉장고 속 재료로 만들 수 있는 요리를 찾아보세요."
};

export default function RootLayout({ children }) {
  return <html lang="ko"><body><Header /><main className="container">{children}</main><footer>냉장고 털기 · 남은 재료를 맛있는 한 끼로</footer></body></html>;
}
