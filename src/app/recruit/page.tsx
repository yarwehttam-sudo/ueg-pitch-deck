import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Thesis from "@/components/Thesis";
import Problem from "@/components/Problem";
import HiddenCost from "@/components/HiddenCost";
import Product from "@/components/Product";
import Structure from "@/components/Structure";
import RevenueModel from "@/components/RevenueModel";
import Market from "@/components/Market";
import CompetitiveEdge from "@/components/CompetitiveEdge";
import DualLeadEngine from "@/components/DualLeadEngine";
import AlreadyBuilt from "@/components/AlreadyBuilt";
import DoorstepDemo from "@/components/DoorstepDemo";
import RecruitEnding from "@/components/audience/RecruitEnding";

export const metadata = {
  title: "UEG — Rep Recruiting",
  description: "United Energy Group — the best sales opportunity in solar.",
};

export default function RecruitPage() {
  return (
    <>
      <Nav audience="recruit" />
      <Hero audience="recruit" />
      <Thesis />
      <Problem />
      <HiddenCost />
      <Product />
      <Structure />
      <RevenueModel />
      <Market />
      <CompetitiveEdge />
      <DualLeadEngine />
      <AlreadyBuilt />
      <DoorstepDemo />
      <RecruitEnding />
    </>
  );
}
