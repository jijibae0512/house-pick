import "./globals.css";

export const metadata = {
  title: "House Pick | 하우스픽",
  description: "동네와 거래 유형으로 상가를 찾아보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
}
