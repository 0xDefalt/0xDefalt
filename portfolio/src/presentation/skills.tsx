"use client";

import { Tabs } from "@base-ui/react/tabs";
import { useState } from "react";
import { skillCategories, skills } from "./components/skill-icons/data";
import { Badge } from "./components/wensity/badge";
import { buttonVariants } from "./components/wensity/button";
import { copy } from "./locales";
import type { Locale } from "@/domain/portfolio";

export function Skills({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const [active, setActive] = useState("all");

  return (
    <section
      className="profile-section"
      id="skills"
      aria-labelledby="skills-title"
      tabIndex={-1}
      onFocus={(event) => {
        // A search result targets the section, even if a previous tab hid the match.
        if (event.target === event.currentTarget) setActive("all");
      }}
    >
      <h2 id="skills-title" className="text-title">{labels.skills}</h2>
      <Tabs.Root value={active} onValueChange={setActive}>
        <Tabs.List
          aria-labelledby="skills-title"
          activateOnFocus
          className="my-3 flex flex-wrap gap-1 border-b border-[var(--border)] pb-2"
        >
          {skillCategories.map((category) => (
            <Tabs.Tab
              key={category}
              value={category}
              data-surface="flat"
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className: "min-h-10 px-2 data-active:bg-[var(--accent-wash)] data-active:text-[var(--accent-text)]",
              })}
            >
              {labels.skillCategories[category]}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {skillCategories.map((category) => (
          <Tabs.Panel key={category} value={category}>
            <ul className="flex flex-wrap gap-2" role="list">
              {skills
                .filter(({ categories }) => category === "all" || categories.includes(category))
                .map(({ name, paths }) => (
                  <li key={name}>
                    <Badge
                      className="skill-badge"
                      data-skill={name}
                      variant="outline"
                      radius="pill"
                      leftIcon={
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          {paths.map((path) => (
                            <path key={path} d={path} />
                          ))}
                        </svg>
                      }
                    >
                      {name}
                    </Badge>
                  </li>
                ))}
            </ul>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </section>
  );
}
