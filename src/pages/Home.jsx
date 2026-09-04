import React from "react";
import HeroSection from "../components/Herosection";
import Card from "../components/Card";
import LatestPost from "../components/LatestPost";
import SundayLetter from "../components/SundayLetter";
import BlogPage from "./BlogPage";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LatestPost />
      <SundayLetter />
      <BlogPage />
    </>
  );
}
