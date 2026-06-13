"use client";

import React from "react";
import { FloatingNavbar } from "./ui/FloatingNavbar";

export function Nav() {
  const navItems = [
    { name: "Skill Tree", link: "#tree" },
    { name: "Challenge", link: "#challenge" },
    { name: "Socratic Mentor", link: "#mentor" }
  ];

  return <FloatingNavbar navItems={navItems} />;
}
