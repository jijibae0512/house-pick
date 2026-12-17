"use client";
import { useEffect, useRef, useState } from "react";
import {
  House,
  Music2,
  Pause,
  ArrowUpRight,
  Heart,
  Search,
  MapPin,
  Store,
  X,
  RotateCcw,
  ArrowUpDown,
} from "lucide-react";

function money(n: number) {
  return [
    n >= 10000 ? Math.floor(n / 10000) + "억" : "",
    n % 10000 ? (n % 10000).toLocaleString("ko-KR") + "만" : "",
  ]
    .filter(Boolean)
    .join(" ");
}
const data = [
  {
    id: 10025,
    area: "연제구 연산동",
    rooms: 0,
    zoning: "준주거지역",
    title: "연산동 오방맛길 대형평수 1층 상가",
    business: "일반음식점 (횟집/해물)",
    elevator: "확인 필요",
    station: "연산역(1), 교대역(1), 교대사거리역(1)",
    cost: 2000,
    rent: 400,
    size: 181.83,
    premium: "1억 2,000만원",
    move: "협의",
    details: [
      ["연면적", "958㎡"],
      ["층수", "지상 1층/지하1~4층"],
      ["화장실", "내부 2개"],
      ["주차", "전체 7대 주차 가능"],
      ["테마", "상가중개, 단독/대형 점포"],
      ["특징", "통임대, 대단지 아파트"],
      ["건축물 용도", "제2종근린생활시설"],
      ["세대수", "1"],
    ],
  },
  {
    id: 10026,
    area: "연제구 연산동",
    rooms: 0,
    zoning: "준주거지역",
    title: "연산동 오방맛길 초입 1층 소형 상가 · 1인 창업 추천",
    station: "연산역(1), 물만골역(3), 거제역(3)",
    cost: 1500,
    rent: 80,
    size: 30.26,
    premium: "3,000만원",
    move: "협의",
    details: [
      ["연면적", "104㎡"],
      ["층수", "지상 1층/2층"],
      ["화장실", "내부 1개"],
      ["주차", "불가"],
      ["테마", "상가중개"],
      ["특징", "역세권"],
      ["건축물 용도", "단독주택"],
      ["허가일", "1974-11-13"],
      ["사용승인일", "1975-03-24"],
      ["방향", "서향 (주된 출입구)"],
    ],
  },
  {
    id: 10008,
    area: "금정구 장전동",
    rooms: 1,
    zoning: "2종일반주거지역",
    title: "부산대 중심상가 1층 시설 특급 · 권리금 없이 비품대 조금으로 인수 기회!",
    station: "장전역(1), 온천장역(1), 구서역(1)",
    cost: 4000,
    rent: 300,
    size: 82.35,
    premium: "없음 (비품대 별도)",
    move: "협의",
    details: [
      ["공급면적", "82.35㎡"],
      ["대지면적", "138.8㎡"],
      ["건축면적", "82.35㎡"],
      ["연면적", "141.87㎡"],
      ["층수", "지상 1층"],
      ["화장실", "내부 1개"],
      ["주차", "불가"],
      ["테마", "프랜차이즈, 상가중개"],
      ["특징", "1층 무권리금, 코너점포"],
      ["난방", "개별"],
    ],
  },
  {
    area: "연제구 연산동",
    rooms: 0,
    zoning: "준주거지역",
    id: 10027,
    title: "연산동 오방맛길 중심 1층상가 시설완비",
    station: "연산역(1), 교대역(1), 거제역(3)",
    cost: 5000,
    rent: 300,
    size: 94.02,
    premium: "5,000만원",
    move: "협의",
    details: [
      ["대지면적", "188.4㎡"],
      ["건축면적", "107.1㎡"],
      ["연면적", "197.52㎡"],
      ["층수", "지상 1층"],
      ["화장실", "내부 1개"],
      ["주차", "세대당 1대 / 전체 1대 주차 가능"],
      ["테마", "프랜차이즈, 상가중개"],
      ["특징", "역세권"],
    ],
  },
  {
    area: "연제구 연산동",
    rooms: 0,
    zoning: "준주거지역",
    id: 10024,
    title: "오방맛길 초입 1층 상가 · 대단지 아파트 앞 소자본 고기집 창업 가능",
    station: "연산역(1), 교대역(1), 교대사거리역(1)",
    cost: 1000,
    rent: 75,
    size: 34.56,
    premium: "1,500만원 (협의 가능)",
    move: "즉시",
    details: [
      ["연면적", "265㎡"],
      ["층수", "지상 1층/지하1~2층"],
      ["화장실", "내부 0개 · 외부 1개"],
      ["주차", "불가"],
      ["테마", "상가중개"],
      ["특징", "횡단보도 앞, 소자본 창업, 대단지 아파트"],
      ["건축물 용도", "단독주택"],
      ["허가일", "1979-09-04"],
      ["사용승인일", "1979-12-27"],
      ["방향", "남동향 (주된 출입구)"],
    ],
  },
];
const homes = data.map((h) => ({
  ...h,
  kind: "상가",
  deal: "월세",
  price: "보증금 " + money(h.cost) + "원 · 월세 " + h.rent + "만원",
  details: [
    ["매물 종류", h.business ?? "일반음식점 (고깃집)"],
    ["권리금", h.premium],
    ["실면적", h.size + "㎡"],
    ["입주 가능일", h.move],
    ["방", h.rooms + "개"],
    ["엘리베이터", h.elevator ?? "없음"],
    ["위반건축물 여부", "없음"],
    ["지목", "대지"],
    ["용도지역", h.zoning],
    ...h.details,
  ],
}));
export default function Home() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [saved, save] = useState<number[]>([]);
  const [only, setOnly] = useState(false);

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
      if (Array.isArray(ids))
        save(homes.filter((h) => ids.includes(h.id)).map((h) => h.id));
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
              h.title +
              " " +
              h.details.flat().join(" ") +
              " " +
              " " +
              h.id +
              " 부산 " +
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
            className="music"
            aria-label={playing ? "음악 일시정지" : "배경음악 재생"}
            aria-pressed={playing}
            onClick={() => {
              const a = audio.current!;
              a.volume = 0.38;
              if (a.paused) void a.play().catch(() => setPlaying(false));
              else a.pause();
            }}
          >
            {playing ? <Pause size={18} /> : <Music2 size={18} />}
            <span>{playing ? "일시정지" : "배경음악"}</span>
          </button>
          <audio
            ref={audio}
            loop
            preload="none"
            src="/night.mp3"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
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
        <section>
          <div className="wrap hero">
            <div className="kicker">BUSAN　/　COMMERCIAL</div>
            <h1>
              부산에서 찾는 <em>내 가게</em>
            </h1>
            <p>동네와 역 이름으로 상가를 찾아보세요.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                search(text);
                document
                  .querySelector("main")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <MapPin color="#6641ea" />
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
                : "부산 상가 매물"}{" "}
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
                <span className="badge">
                  <i>
                    <Store size={17} /> 상가 임대
                  </i>{" "}
                  No. {h.id}
                </span>
                <strong className="headline">{h.title}</strong>부산 {h.area} ·
                실면적 {h.size}㎡ · 입주 {h.move}
                <strong className="price">{h.price} (부가세 미포함)</strong>
                권리금 {h.premium}
                <div className="more">
                  상세 정보 보기 <ArrowUpRight size={19} />
                </div>
              </button>
              <button
                className="like"
                aria-label={h.id + " 찜"}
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
        <footer>HousePick · 부산 상가</footer>
      </main>
      <dialog ref={modal} aria-label="매물 상세">
        <button
          className="close"
          aria-label="닫기"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <div className="detail">
          매물번호 {home.id}
          <strong>{home.title}</strong>
          부산 {home.area}
          <strong className="price">{home.price} (부가세 미포함)</strong>
          <dl>
            {[...home.details, ["인근 지하철", home.station]].map(
              ([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ),
            )}
          </dl>
          <button onClick={() => toggle(home.id)}>
            <Heart size={18} />
            {saved.includes(home.id) ? "찜 해제" : "매물 찜하기"}
          </button>
        </div>
      </dialog>
    </>
  );
}
