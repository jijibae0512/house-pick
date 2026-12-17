"use client";
import { useEffect, useRef, useState } from "react";
import {
  House,
  Heart,
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  RotateCcw,
  ArrowUpDown,
} from "lucide-react";

const data: [
  number,
  string,
  string,
  string,
  string,
  number,
  number,
  number,
  number,
][] = [
  [7, "성동구 성수동", "서울숲역", "아파트", "전세", 48000, 0, 59, 12],
  [4, "마포구 연남동", "홍대입구역", "오피스텔", "월세", 1000, 85, 32, 6],
  [6, "강남구 청담동", "청담역", "빌라", "매매", 125000, 0, 84, 3],
  [3, "용산구 한남동", "한강진역", "아파트", "전세", 65000, 0, 74, 8],
  [5, "종로구 평창동", "경복궁역", "단독주택", "매매", 198000, 0, 172, 2],
  [2, "송파구 잠실동", "잠실역", "아파트", "월세", 5000, 140, 49, 15],
  [1, "서초구 내곡동", "청계산입구역", "단독주택", "매매", 156000, 0, 142, 2],
  [8, "은평구 진관동", "구파발역", "단독주택", "전세", 72000, 0, 122, 2],
  [9, "강남구 자곡동", "수서역", "단독주택", "월세", 20000, 280, 128, 2],
];
function money(n: number) {
  return [
    n >= 10000 ? Math.floor(n / 10000) + "억" : "",
    n % 10000 ? (n % 10000).toLocaleString("ko-KR") + "만" : "",
  ]
    .filter(Boolean)
    .join(" ");
}
const homes = data.map(
  ([id, area, station, kind, deal, cost, rent, size, floor]) => ({
    id,
    area,
    station,
    kind,
    deal,
    cost,
    rent,
    size,
    floor,
    price: deal + " " + money(cost) + (rent ? " / " + rent + "만" : ""),
  }),
);
export default function Home() {
  const [saved, save] = useState<number[]>([]);
  const [only, setOnly] = useState(false);
  const [slide, setSlide] = useState(0);
  const [text, input] = useState("");
  const [query, search] = useState("");
  const [deal, setDeal] = useState("전체");
  const [kind, setKind] = useState("");
  const [cap, setCap] = useState("");
  const [sort, order] = useState("");
  const [home, select] = useState(homes[0]);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem("picks") || "[]");
      if (Array.isArray(ids)) save(ids);
    } catch {}
  }, []);
  function toggle(id: number) {
    const next = saved.includes(id)
      ? saved.filter((v) => v !== id)
      : [...saved, id];
    save(next);
    try {
      localStorage.setItem("picks", JSON.stringify(next));
    } catch {}
  }
  function reset() {
    input("");
    search("");
    setDeal("전체");
    setKind("");
    setCap("");
    order("");
  }
  function browse(value: boolean) {
    reset();
    setOnly(value);
    window.scrollTo(0, 0);
  }
  const list = homes
    .filter(
      (h) =>
        (!only || saved.includes(h.id)) &&
        (deal === "전체" || deal === h.deal) &&
        (!kind || kind === h.kind) &&
        (!cap || h.cost <= Number(cap)) &&
        query
          .trim()
          .split(/\s+/)
          .every((word) =>
            (
              "서울 " +
              h.area +
              " " +
              h.station +
              " " +
              h.kind +
              " " +
              h.deal
            ).includes(word),
          ),
    )
    .sort((a, b) =>
      sort === "size"
        ? b.size - a.size
        : sort === "price"
          ? a.cost - b.cost
          : 0,
    );
  return (
    <>
      <header>
        <div className="wrap row">
          <button className="brand" onClick={() => browse(false)}>
            <House strokeWidth={3} />
            HousePick
          </button>
          <button
            className="nav"
            aria-pressed={!only}
            onClick={() => browse(false)}
          >
            매물 찾기
          </button>
          <button
            className="favorites"
            aria-pressed={only}
            onClick={() => browse(true)}
          >
            <Heart size={19} />
            찜한 매물 <b>{saved.length}</b>
          </button>
        </div>
      </header>
      {!only && (
        <section
          style={{
            backgroundImage:
              "linear-gradient(90deg,#101712ad,transparent 94%),url(/" +
              [2, 5, 7][slide] +
              ".jpg)",
          }}
        >
          <div className="wrap hero">
            <h1>내 취향에 딱 맞는 집</h1>
            <p>서울의 다양한 매물을 한곳에서 만나보세요.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                search(text);
                document
                  .querySelector("main")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MapPin color="#00866f" />
              <input
                type="search"
                aria-label="매물 검색"
                placeholder="지역, 지하철역, 매물 유형 검색"
                value={text}
                onChange={(e) => input(e.target.value)}
              />
              <button aria-label="검색">
                <Search />
              </button>
            </form>
            <aside>
              <button
                aria-label="이전 사진"
                onClick={() => setSlide((slide + 2) % 3)}
              >
                <ChevronLeft />
              </button>
              0{slide + 1}　/　03
              <button
                aria-label="다음 사진"
                onClick={() => setSlide((slide + 1) % 3)}
              >
                <ChevronRight />
              </button>
            </aside>
          </div>
        </section>
      )}
      <main className="wrap">
        <div className="row title">
          <h2>
            {only
              ? "찜한 매물"
              : query
                ? "‘" + query + "’ 검색 결과"
                : "서울 추천 매물"}{" "}
            <b>{list.length}</b>
          </h2>
          <label>
            <ArrowUpDown size={16} />
            <select
              aria-label="정렬"
              value={sort}
              onChange={(e) => order(e.target.value)}
            >
              <option value="">추천순</option>
              <option value="price">가격·보증금 낮은순</option>
              <option value="size">넓은순</option>
            </select>
          </label>
        </div>
        <div className="row filters">
          {["전체", "매매", "전세", "월세"].map((v) => (
            <button
              key={v}
              aria-pressed={v === deal}
              onClick={() => setDeal(v)}
            >
              {v}
            </button>
          ))}
          <select
            aria-label="매물 유형"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          >
            <option value="">매물 유형</option>
            {Array.from(new Set(homes.map((h) => h.kind))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <select
            aria-label="가격 또는 보증금 상한"
            value={cap}
            onChange={(e) => setCap(e.target.value)}
          >
            <option value="">가격·보증금</option>
            {[1000, 5000, 10000, 30000, 50000, 100000, 150000].map((n) => (
              <option key={n} value={n}>
                {money(n)} 이하
              </option>
            ))}
          </select>
          <button aria-label="조건 초기화" onClick={reset}>
            <RotateCcw size={17} />
          </button>
        </div>
        <div className="grid">
          {list.map((h) => (
            <article key={h.id}>
              <button
                className="card"
                onClick={() => {
                  select(h);
                  modal.current?.showModal();
                }}
              >
                <img src={"/" + h.id + ".jpg"} alt={h.area + " 예시 사진"} />
                <small>{h.kind}</small>
                <strong>{h.price}</strong>서울 {h.area}
                <div className="info">
                  {h.station} · {h.size}㎡ · {h.floor}층
                </div>
              </button>
              <button
                className="like"
                aria-label={h.area + " 찜"}
                aria-pressed={saved.includes(h.id)}
                onClick={() => toggle(h.id)}
              >
                <Heart />
              </button>
            </article>
          ))}
        </div>
        {!list.length && (
          <div className="empty">
            {only && !saved.length
              ? "하트를 눌러 마음에 드는 집을 저장하세요."
              : "조건에 맞는 매물이 없어요."}
            <button onClick={() => browse(false)}>전체 매물 보기</button>
          </div>
        )}
        <footer>
          HousePick　·　모든 매물 정보와 사진은 서비스 시연용 예시입니다.
        </footer>
      </main>
      <dialog ref={modal} aria-label="매물 상세">
        <button
          className="close"
          aria-label="닫기"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <img src={"/" + home.id + ".jpg"} alt={home.area + " 예시 사진"} />
        <div className="detail">
          {home.kind} · 예시 매물<strong>{home.price}</strong>
          서울 {home.area} · {home.station}
          <p>
            전용면적 {home.size}㎡ (약 {Math.round(home.size / 3.3058)}평) ·{" "}
            {home.floor}층
          </p>
          {home.rent > 0 && (
            <p>
              보증금 {money(home.cost)}원 · 월세 {home.rent}만원
            </p>
          )}
          <button onClick={() => toggle(home.id)}>
            <Heart size={18} />
            {saved.includes(home.id) ? "찜 해제" : "매물 찜하기"}
          </button>
        </div>
      </dialog>
    </>
  );
}
