import Image from "next/image";
import { Project } from "@/types";
import { cn } from "@/lib/utils";

const illustrationSrc: Record<Project["illustration"], string> = {
  shopmate: "/images/projects/shopmate.jpg",
  vpnvend: "/images/projects/vpnvend.jpg",
  mediabot: "/images/projects/mediabot.jpg",
  firesystem: "/images/projects/firesystem.jpg",
  squarebaby: "/images/projects/squarebaby.jpg",
  pharmacy: "/images/projects/pharmacy.png",
};

const showWhole: Partial<Record<Project["illustration"], boolean>> = {
  pharmacy: true,
};

export function ProjectIllustration({
  illustration,
  title,
}: {
  illustration: Project["illustration"];
  title: string;
}) {
  return (
    <Image
      src={illustrationSrc[illustration]}
      alt={`${title} project preview`}
      fill
      sizes="(min-width: 640px) 50vw, 100vw"
      className={cn(
        "transition-transform duration-slow ease-standard motion-safe:group-hover:scale-[1.015]",
        showWhole[illustration]
          ? "bg-white object-contain p-3"
          : "object-cover"
      )}
    />
  );
}
