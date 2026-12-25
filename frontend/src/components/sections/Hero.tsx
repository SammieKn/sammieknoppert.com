"use client";

import Link from "next/link";

import { BackgroundOrbs } from "@/components/ui/background-orbs";
import { Button } from "@/components/ui/button";
import { useTypingEffect } from "@/hooks/use-typing-effect";

import { HeroImage } from "./HeroImage";
import { HeroStats } from "./HeroStats";

function FloatingShapes() {
  return (
    <BackgroundOrbs
      orbs={[
        {
          position: "-right-32 -top-32",
          size: "h-96 w-96",
          gradient:
            "bg-gradient-to-br from-primary/25 via-chart-1/15 to-transparent dark:from-primary/20 dark:via-chart-1/10",
          blur: "blur-3xl",
        },
        {
          position: "-bottom-24 -left-24",
          size: "h-72 w-72",
          gradient:
            "bg-gradient-to-tr from-chart-2/20 via-primary/15 to-transparent dark:from-chart-2/15 dark:via-primary/10",
          blur: "blur-3xl",
          animationDelay: "1s",
        },
        {
          position: "right-1/4 top-1/3",
          size: "h-48 w-48",
          gradient:
            "bg-gradient-to-br from-chart-4/15 to-transparent dark:from-chart-4/10",
          blur: "blur-2xl",
          animationDelay: "2s",
        },
      ]}
      dots={[
        {
          position: "left-[15%] top-[20%]",
          size: "h-3 w-3",
          color: "bg-primary/40 dark:bg-primary/30",
          animation: "animate-float",
        },
        {
          position: "right-[20%] top-[15%]",
          size: "h-2 w-2",
          color: "bg-chart-1/55 dark:bg-chart-1/40",
          animation: "animate-float-delayed",
        },
        {
          position: "bottom-[30%] left-[10%]",
          size: "h-4 w-4",
          color: "bg-chart-2/30 dark:bg-chart-2/20",
          animation: "animate-float",
          transform: "rotate-45",
        },
        {
          position: "bottom-[20%] right-[15%]",
          size: "h-3 w-3",
          color: "bg-chart-4/35 dark:bg-chart-4/25",
          animation: "animate-float-delayed",
          shape: "rounded-sm",
        },
        {
          position: "left-[30%] top-[60%]",
          size: "h-2 w-2",
          color: "bg-primary/30 dark:bg-primary/20",
          animation: "animate-float",
        },
      ]}
      showGrid
      gridVariant="default"
    />
  );
}

export function Hero() {
  const roles = [
    "Data Scientist",
    "AI Engineer",
    "Civil Engineering Graduate",
    "Problem Solver",
  ];
  const typedRole = useTypingEffect(roles);

  return (
    <section
      id="home"
      className="relative min-h-[90vh] overflow-hidden py-16 md:py-24"
    >
      <FloatingShapes />

      <div className="container relative z-10 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* Left: Text content */}
        <div className="flex flex-col gap-8">
          {/* Badge */}
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chart-2 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-chart-2" />
              </span>
              Available for opportunities
            </span>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            {/* The name is part of the h1 so search engines link it to this page */}
            <h1 className="space-y-4">
              <span
                className="animate-fade-in-up block text-lg font-medium text-muted-foreground"
                style={{ animationDelay: "0.1s" }}
              >
                Hi, I&apos;m Sammie Knoppert 👋
              </span>{" "}
              <span
                className="animate-fade-in-up block text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
                style={{ animationDelay: "0.2s" }}
              >
                Building the{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
                    Bridge
                  </span>
                  <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-gradient-to-r from-primary via-chart-1 to-chart-2 opacity-50" />
                </span>{" "}
                between Civil Engineering & AI
              </span>
            </h1>

            {/* Typing effect */}
            <div
              className="animate-fade-in-up h-8 text-xl text-muted-foreground md:text-2xl"
              style={{ animationDelay: "0.3s" }}
            >
              <span>{typedRole}</span>
              <span className="ml-0.5 inline-block h-6 w-0.5 animate-blink bg-primary" />
            </div>

            <p
              className="animate-fade-in-up max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
              style={{ animationDelay: "0.4s" }}
            >
              I build practical, reliable software that connects real-world
              engineering challenges with modern AI tooling and automation.
              Turning complex problems into elegant solutions.
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className="animate-fade-in-up flex flex-wrap gap-4"
            style={{ animationDelay: "0.5s" }}
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link href="/projects">
                <span className="relative z-10">View Projects</span>
                <span className="absolute inset-0 -z-0 bg-gradient-to-r from-chart-1 to-chart-2 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group border-primary/20 transition-[background-color,border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:shadow-md"
            >
              <Link href="/#contact">
                <span>Contact Me</span>
                <span className="ml-2 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </Button>
          </div>

          {/* Stats/highlights */}
          <HeroStats />
        </div>

        {/* Right: Image with decorations */}
        <HeroImage
          src="/images/avatar/avatar_hero.webp"
          alt="Portrait of Sammie Knoppert"
        />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs">Scroll to explore</span>
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
