"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useRef, useState } from "react";
import { Button } from "./components/wensity/button";
import { IconClose } from "./components/wensity/icons/close";
import { IconSearch } from "./components/wensity/icons/search";
import { copy } from "./locales";
import type { Locale } from "@/domain/portfolio";
import { filterSearchEntries, type SearchEntry } from "./site-search-data";

export function SiteSearch({ entries, locale, basePath }: {
  entries: readonly SearchEntry[];
  locale: Locale;
  basePath: string;
}) {
  const labels = copy[locale];
  const inputRef = useRef<HTMLInputElement>(null);
  const followingResult = useRef(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const results = filterSearchEntries(entries, query);

  useEffect(() => {
    function openSearch(event: KeyboardEvent) {
      if (
        event.defaultPrevented || event.repeat || event.altKey || event.shiftKey
        || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k"
      ) return;

      event.preventDefault();
      followingResult.current = false;
      setOpen(true);
      inputRef.current?.focus();
    }

    document.addEventListener("keydown", openSearch);
    return () => document.removeEventListener("keydown", openSearch);
  }, []);

  function changeOpen(next: boolean) {
    if (next) followingResult.current = false;
    setOpen(next);
    if (!next) setQuery("");
  }

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <Dialog.Trigger
        render={
          <Button
            variant="ghost"
            aria-label={labels.search}
            aria-keyshortcuts="Control+K Meta+K"
            className="min-h-11 min-w-11 px-0 sm:px-2.5"
          >
            <IconSearch />
            <span className="hidden sm:inline">{labels.search}</span>
          </Button>
        }
      />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-20 bg-[#11111b]/55" />
        <Dialog.Viewport className="fixed inset-0 z-20 flex items-start justify-center px-3 pt-[min(12dvh,6rem)]">
          <Dialog.Popup
            data-surface="panel"
            aria-label={labels.search}
            initialFocus={inputRef}
            finalFocus={() => !followingResult.current}
            className="flex max-h-[80dvh] w-full max-w-lg flex-col overflow-hidden rounded-[var(--primitive-radius-surface)] shadow-xl outline-none"
          >
            <Dialog.Title className="sr-only">{labels.search}</Dialog.Title>
            <Autocomplete.Root inline open mode="none" autoHighlight="always" value={query} onValueChange={setQuery}>
              <div className="flex shrink-0 items-center gap-2 border-b border-[var(--border)] px-3">
                <IconSearch className="size-5 shrink-0 text-[var(--accent-text)]" />
                <Autocomplete.Input
                  ref={inputRef}
                  aria-label={labels.search}
                  placeholder={labels.searchPlaceholder}
                  autoComplete="off"
                  spellCheck={false}
                  className="h-13 min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-[var(--muted-foreground)]"
                />
                <Dialog.Close render={<Button variant="ghost" size="icon" className="size-11" aria-label={labels.closeSearch}><IconClose /></Button>} />
              </div>
              <Autocomplete.List className="min-h-0 overflow-y-auto overscroll-contain p-1.5">
                {results.map((entry) => (
                  <Autocomplete.Item
                    key={entry.href}
                    value={entry.href}
                    render={<a href={`${basePath}${entry.href}`} />}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

                      followingResult.current = true;
                      changeOpen(false);
                    }}
                    className="flex min-h-11 cursor-pointer flex-col justify-center gap-0.5 rounded-[var(--primitive-radius-control)] px-3 py-2 outline-none data-highlighted:bg-[var(--accent-wash)]"
                  >
                    <span className="text-label">{entry.title}</span>
                    {entry.description && (
                      <span className="text-caption text-[var(--muted-foreground)]">{entry.description}</span>
                    )}
                  </Autocomplete.Item>
                ))}
              </Autocomplete.List>
              {results.length === 0 && (
                <p role="status" className="px-4 pb-4 text-caption text-[var(--muted-foreground)]">{labels.searchEmpty}</p>
              )}
            </Autocomplete.Root>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
