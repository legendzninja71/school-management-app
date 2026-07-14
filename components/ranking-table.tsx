"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { rankings, creators } from "@/data/creators";
import { useState } from "react";

type Key = "rank" | "name" | "subscribers";
const featured = new Map(creators.map((creator) => [creator.name, creator]));
// Add mapping for "Cocomelon - Nursery Rhymes" to match the rankings array
featured.set("Cocomelon - Nursery Rhymes", featured.get("Cocomelon")!);
const icons: Record<string, string> = {
  "Cocomelon - Nursery Rhymes": "/channel-icons/cocomelon.png", "Kids Diana Show": "/channel-icons/kids-diana-show.png", "Like Nastya": "/channel-icons/like-nastya.png", "Stokes Twins": "/channel-icons/stokes-twins.png", "Zee Music Company": "/channel-icons/zee-music-company.png", WWE: "/channel-icons/wwe.png", PewDiePie: "/channel-icons/pewdiepie-ranking.png", Goldmines: "/channel-icons/goldmines.png", "Sony SAB": "/channel-icons/sony-sab.png", "Alan Chikin Chow": "/channel-icons/alan-chikin-chow.png", BLACKPINK: "/channel-icons/blackpink.png", "ChuChu TV": "/channel-icons/chuchu-tv.png", BANGTANTV: "/channel-icons/bangtangtv.png", "Zee TV": "/channel-icons/zee-tv.png", A4: "/channel-icons/a4.png", "5-Minute Crafts": "/channel-icons/5-minute-crafts.png", Pinkfong: "/channel-icons/pinkfong.png", "Tips Official": "/channel-icons/tips-official.png", "Toys and Colors": "/channel-icons/toys-and-colors.png", "HYBE LABELS": "/channel-icons/hybe-labels.png", "Justin Bieber": "/channel-icons/justin-bieber.png",
};
const fallbackIcon = "/channel-icons/mrbeast.png";

export function RankingTable() {
  const [key, setKey] = useState<Key>("rank"); const [ascending, setAscending] = useState(true);
  const rows = [...rankings].sort((a, b) => key === "rank" ? (ascending ? rankings.indexOf(a) - rankings.indexOf(b) : rankings.indexOf(b) - rankings.indexOf(a)) : key === "name" ? (ascending ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0])) : (ascending ? Number.parseFloat(a[1]) - Number.parseFloat(b[1]) : Number.parseFloat(b[1]) - Number.parseFloat(a[1])));
  const sort = (next: Key) => { setAscending(next === key ? !ascending : next === "rank"); setKey(next); };
  return <div className="ranking-wrap"><div className="ranking-toolbar"><span>25 channels · Worldwide</span><span>Sort by <button onClick={() => sort("rank")}>rank</button> / <button onClick={() => sort("name")}>name</button> / <button onClick={() => sort("subscribers")}>subscribers</button></span></div><div className="ranking-table" role="table" aria-label="Top 25 YouTube channels"><div className="ranking-head" role="row"><button onClick={() => sort("rank")}>Rank</button><button onClick={() => sort("name")}>Channel</button><button onClick={() => sort("subscribers")}>Subscribers</button><span>Category</span><span>Base</span></div>{rows.map((row) => { const creator = featured.get(row[0]); const icon = creator?.icon ?? icons[row[0]] ?? fallbackIcon; return <div className="ranking-row" role="row" key={row[0]}><span className="rank-num">{String(rankings.indexOf(row) + 1).padStart(2, "0")}</span><div className="channel-cell"><span className="mini-orb"><img src={icon} alt=""/></span>{creator ? <Link href={`/creators/${creator.slug}`}>{row[0]} <i>↗</i></Link> : <strong>{row[0]}</strong>}</div><strong>{row[1]}</strong><span>{row[2]}</span><span>{row[3]}</span></div>; })}</div></div>;
}
