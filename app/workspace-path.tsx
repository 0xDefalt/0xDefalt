"use client";

import { useState } from "react";
import { Button } from "./components/wensity/button";
import { IconRefresh } from "./components/wensity/icons/refresh";

const windowsPath = "E:\\Projects\\";
const linuxPath = "~/Projects/";

export function WorkspacePath({ showLinux, showWindows }: { showLinux: string; showWindows: string }) {
  const [linux, setLinux] = useState(false);
  const path = linux ? linuxPath : windowsPath;
  const action = linux ? showWindows : showLinux;

  return (
    <Button
      aria-label={`${path} · ${action}`}
      variant="outline"
      onClick={() => setLinux((current) => !current)}
      rightIcon={<IconRefresh />}
      className="min-h-11 font-mono"
    >
      <code>{path}</code>
    </Button>
  );
}
