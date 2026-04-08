"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Copy, Check } from "lucide-react";

export default function GalleryPage() {
  const [images, setImages] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    const list = [
      "bloomberg_businessweek_adbad6.jpg", "animated_map_of_td_bank_locations_7dbe04.gif", "the_walrus_94b515.jpg", "the_arrow___aarp_a83de6.jpg", "_university_of_waterloo_magazine__spring_494322.jpg", "mozilla___lettering___screen_shot_2017_0_1b99cc.png", "wilfred_laurier_university_campus_magazi_70030a.png", "design_edge_canada_fe8018.jpg", "design_hope_toronto_poster_959974.jpg", "mccann_canada___xbox360__52785c.jpg", "hershey_s_campaign_for_havas_518ce5.jpg", "mccann_canada___chevrolet_malibu_69fae0.jpg", "als___lowe_roche_76bfce.jpg", "soapbox_design_x_habitat_for_humanity_873f1c.jpg", "grip___kokanee_ed4227.jpg", "the_business_of_graphic_design__the_rgd__30c6c1.jpg", "new_york_times_magazine_a41385.png", "time_magazine_b0871c.jpg", "toronto_life_8e9c11.jpg", "esquire_black_book_46d32a.jpg", "esquire_black_book_68c8f6.jpg", "western_university_s_ivey_business_schoo_eabd4c.jpg", "metcalf_foundation_70a1d1.jpg", "marketing_magazine_f56075.jpg", "avenue_edmonton__ef4ec1.png", "the_content_inspiration_was_notes_and_s_1fe52f.jpg", "rooted__established__loved_e95ab2.jpg", "slaying_superbugs__can_an_ancient_viral__393d41.jpg", "soviet_space_race_3c18e9.jpg", "meat_map_0337bc.jpg", "survivor_guilt_a6393d.jpg", "ink_on_the_carpet_a64ffb.jpg", "photo_by_luis_mora_b4e4d9.jpg", "ben_weeks_portrait_photograph_by_jim_ryc_8826ed.png", "abc_stay_home_with_me_43d600.png", "my_stationery_s_c9af6d.jpg", "my_stationery_s_f2e2b4.jpg", "my_stationery_s_012eaa.jpg", "my_stationery_s_4436f9.jpg", "my_stationery_s_6484dd.jpg", "my_stationery_s_6bdb56.jpg", "my_stationery_s_f99acf.jpg", "ChalkMurals__def04e.jpg", "Canadian_Colloq_eb1859.jpg", "PEN_Canada_Annu_b2883b.jpg", "Archive__5a4346.jpg"
    ];
    setImages(list);
  }, []);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <main className="container" style={{ paddingTop: "10vh", paddingBottom: "10vh" }}>
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)", textDecoration: "none", marginBottom: "3rem" }}>
        <ArrowLeft size={18} /> Back to Home
      </Link>
      
      <div style={{ marginBottom: "5rem" }}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Master Asset Index</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "3rem" }}>
        {images.map((img, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ position: "relative", aspectRatio: "1/1", backgroundColor: "rgba(255,255,255,0.03)", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-color)" }}>
              <Image 
                src={`/projects/scraped/${img}`} 
                alt={img} 
                fill 
                style={{ objectFit: "cover" }}
                unoptimized
              />
            </div>
            <button 
              onClick={() => copyToClipboard(img, i)}
              style={{ 
                background: "none", 
                border: "none", 
                color: copiedIndex === i ? "var(--accent)" : "var(--text-secondary)", 
                fontSize: "0.85rem", 
                textAlign: "left", 
                cursor: "pointer", 
                display: "flex", 
                alignItems: "center", 
                gap: "0.5rem",
                wordBreak: "break-all",
                lineHeight: "1.4"
              }}
            >
              {copiedIndex === i ? <Check size={14} /> : <Copy size={14} />}
              {img}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
