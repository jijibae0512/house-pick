"use client";

import { useState } from "react";

const homes = [
  ["마포구 연남동", "전세", "3억 2,000만", "빌라 · 48㎡ · 3층"],
  ["성동구 성수동", "월세", "1,000 / 85만", "오피스텔 · 26㎡ · 7층"],
  ["송파구 잠실동", "매매", "12억", "아파트 · 59㎡ · 12층"],
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("전체");
  const results = homes.filter(([area, deal]) =>
    ("서울 " + area).includes(query.trim()) && (type === "전체" || deal === type)
  );

  return (
    <main>
      <header>⌂ House Pick</header>
      <section>
        <h1>어느 동네에서 살고 싶으세요?</h1>
        <input type="search" aria-label="지역 검색" placeholder="서울 구·동 검색" value={query}
          onChange={event => setQuery(event.target.value)} />
        <nav aria-label="거래 유형">
          {["전체", "매매", "전세", "월세"].map(item =>
            <button key={item} aria-pressed={type === item} onClick={() => setType(item)}>{item}</button>
          )}
        </nav>
      </section>
      <h2>예시 매물 {results.length}개</h2>
      {results.map(([area, deal, price, details]) =>
        <article key={area}>
          <strong>{deal} {price}</strong>
          <span>서울 {area}</span>
          <small>{details}</small>
        </article>
      )}
      {!results.length && <p>지역이나 거래 유형을 바꿔 보세요.</p>}
    </main>
  );
}
