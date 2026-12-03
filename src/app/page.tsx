import { AfterHours } from "@/components/sections/AfterHours";
import { Compliance } from "@/components/sections/Compliance";
import { Doctors } from "@/components/sections/Doctors";
import { FamilyOfCare } from "@/components/sections/FamilyOfCare";
import { Hero } from "@/components/sections/Hero";
import { MakeTheSwitch } from "@/components/sections/MakeTheSwitch";
import { Marquee } from "@/components/sections/Marquee";
import { News } from "@/components/sections/News";
import { Partners } from "@/components/sections/Partners";
import { TransferTeaser } from "@/components/sections/TransferTeaser";
import { WhyCompare } from "@/components/sections/WhyCompare";
import { Stats } from "@/components/sections/Stats";
import { Container } from "@/components/ui/Container";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Container>
        <WhyCompare />
        <Stats />
        <AfterHours />
        <Doctors />
        <Partners />
        <FamilyOfCare />
        <Compliance />
        <TransferTeaser />
        <News />
        <MakeTheSwitch />
      </Container>
    </>
  );
}
