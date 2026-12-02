import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { NavbarHero } from "@/components/NavbarHero";
import { PapelPicadoDivider } from "@/components/RetroOrnament";
import { StoryAndOccasions } from "@/components/StoryAndOccasions";
import { PackagesAndRepertoire } from "@/components/PackagesAndRepertoire";
import { ReviewsFaqBooking } from "@/components/ReviewsFaqBooking";
import { GROUP_INFO, PACKAGES } from "@/lib/mariachi-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${GROUP_INFO.name} · Serenatas y Shows de Mariachi en ${GROUP_INFO.city}` },
      {
        name: "description",
        content: `Contrata a ${GROUP_INFO.name}, ${GROUP_INFO.tagline}. Serenatas, cumpleaños, quince años y shows en vivo con alma retro-mexicana y video incluido.`,
      },
      {
        property: "og:title",
        content: `${GROUP_INFO.name} · Serenatas y Shows de Mariachi`,
      },
      {
        property: "og:description",
        content:
          "Más de 25 años llevando serenatas nocturnas, vestuario de gala y folclor mexicano. Reserva fácil por WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedService, setSelectedService] = useState<string>(
    PACKAGES[0]?.id ?? "Serenata en Manizales",
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("madre");
  const [selectedSongs, setSelectedSongs] = useState<string[]>([]);

  function handleSelectOccasion(occasionTitle: string, occasionId: string) {
    setSelectedOccasion(occasionTitle);
    const validCategories = ["madre", "amor", "cumpleanos", "quince", "padre", "show"];
    if (validCategories.includes(occasionId)) {
      setActiveCategory(occasionId);
      document.getElementById("repertorio")?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleSelectPackage(packageId: string) {
    setSelectedService(packageId);
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleToggleSong(songTitle: string) {
    setSelectedSongs((prev) =>
      prev.includes(songTitle) ? prev.filter((item) => item !== songTitle) : [...prev, songTitle],
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <NavbarHero />
      <PapelPicadoDivider />
      <StoryAndOccasions onSelectOccasion={handleSelectOccasion} />
      <PackagesAndRepertoire
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        selectedSongs={selectedSongs}
        onToggleSong={handleToggleSong}
        onSelectPackage={handleSelectPackage}
      />
      <ReviewsFaqBooking
        selectedService={selectedService}
        selectedOccasion={selectedOccasion}
        selectedSongs={selectedSongs}
      />
    </main>
  );
}
