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
import InvestorEnding from "@/components/audience/InvestorEnding";

export const metadata = {
  title: "UEG — Investor Overview",
  description: "United Energy Group pitch for investors and strategic partners.",
};

export default function InvestorPage() {
  return (
    <>
      <Nav audience="investor" />
      <Hero audience="investor" />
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
      <InvestorEnding />
    </>
  );
}
