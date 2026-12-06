import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import Header from "../Header/Header";
import About from "../About/About";
import Experience from "../Experience/Experience";
import Projects from "../Projects/Projects";
import Reviews from "../Reviews/Reviews";
import styles from "./Layout.module.scss";
import MouseLight from "@/components/MouseLight/MouseLight";
import { observeReveal } from "@/hooks";
import CoreSkills from "@/components/CoreSkills/CoreSkills";

export default function Layout() {
  useEffect(() => observeReveal(), []);

  return (
    <>
      <MouseLight />
      <Header />
      <main className={styles["main-wrapper"]}>
        <Outlet />
        <About />
        <CoreSkills />
        <Experience />
        <Projects />
        <Reviews />
      </main>
    </>
  );
}
