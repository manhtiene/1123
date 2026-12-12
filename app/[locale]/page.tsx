"use client";

import Banner from "@/features/client/home/components/Banner";
import Esim from "@/features/client/home/components/Esim";
import EsimInfo from "@/features/client/home/components/EsimInfo";
import PhysicalSim from "@/features/client/home/components/PhysicalSim";
import { useLocale } from "next-intl";
import "../../features/client/home/style/home.css";

export default function HomePage() {
  const locale = useLocale();

  return (
    
    <div className="container mx-auto ">
      <Banner />
      <Esim />
            {locale === "vi" && <PhysicalSim />}

      <EsimInfo />
    </div>
  );
}
