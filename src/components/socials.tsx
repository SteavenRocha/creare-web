import type { Settings } from "@/content/types";
import { isPreview } from "@/lib/env";
import { type Brand, BrandIcon } from "./icons";

const networks = [
  { key: "facebook", name: "Facebook", color: "text-[#0866ff]" },
  { key: "instagram", name: "Instagram", color: "text-[#e4405f]" },
  { key: "tiktok", name: "TikTok", color: "text-black" },
  { key: "youtube", name: "YouTube", color: "text-[#ff0000]" },
] as const;

/** Sin enlace, la red solo se ve en la vista previa y no se puede pulsar. */
export function Socials({ settings, tiles }: { settings: Settings; tiles?: boolean }) {
  const shown = networks.filter(({ key }) => settings[key] || isPreview);
  if (!shown.length) return null;
  return (
    <ul className={tiles ? "flex flex-wrap gap-3.5" : "flex gap-3 text-title"}>
      {shown.map(({ key, name, color }) => {
        const icon = <BrandIcon name={key as Brand} size={tiles ? 40 : 22} className={tiles ? color : undefined} />;
        const box = tiles
          ? "flex size-16 items-center justify-center rounded-card bg-surface lg:size-20"
          : "flex size-8 items-center justify-center";
        return (
          <li key={key}>
            {settings[key] ? (
              <a href={settings[key]} target="_blank" rel="noopener noreferrer" aria-label={`CREARE en ${name}`} className={box}>
                {icon}
              </a>
            ) : (
              <span className={box} title={`${name}: enlace por confirmar`}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
