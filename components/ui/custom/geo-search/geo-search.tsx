"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

import { getAutoCompleteSuggestions, getLookupDetails } from "@/services/client/geo-encoder-service";
import { Autocomplete } from "@/types/lib/HERE/autocomplete";
import { Lookup } from "@/types/lib/HERE/lookup";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type GeoSearchProps = {
  id?: string;
  onLookupResult?: (lookupResult: Lookup) => void;
  onTextChange?: (text: string) => void;
  propertyAddres?: string;
  className?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  placeholder?: string;
  direction?: "top" | "bottom";
  /** on init -> will trigger autocomplete search and lookup for the first result */
  defaultValue?: string;
};

const SEARCH_DEBOUNCE_TIME = 150;

export function GeoSearch({
  id,
  defaultValue,
  propertyAddres,
  className,
  inputClassName,
  dropdownClassName,
  placeholder,
  direction = "bottom",
  onLookupResult,
  onTextChange,
}: GeoSearchProps) {
  const currentAutocompleteController = useRef<AbortController | null>(null);
  const currentLookupController = useRef<AbortController | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [searchText, setSearchText] = useState(propertyAddres || defaultValue || "");
  const [searchResults, setSearchResults] = useState<Autocomplete[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!defaultValue) {
      return;
    }

    async function handleDefaultValue() {
      const autocompleteResult = await getAutoCompleteSuggestions({
        q: defaultValue,
        lang: "fr,en",
        in: "countryCode:FRA",
      }).result;

      const selectResult = autocompleteResult?.items?.[0];
      if (!selectResult) {
        return;
      }

      const lookupResponse = await getLookupDetails({
        id: selectResult.id,
      }).result;

      setSearchText(selectResult.address.label);
      onLookupResult?.(lookupResponse);
    }
    handleDefaultValue();
  }, []);

  useEffect(() => {
    function handleWindowClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setSearchResults([]);
        setActiveIndex(-1);
      }
    }

    if (searchResults.length > 0) {
      window.addEventListener("click", handleWindowClick);
      return () => window.removeEventListener("click", handleWindowClick);
    }
  }, [searchResults.length]);

  function clearCurrentControllers() {
    if (currentAutocompleteController.current) {
      currentAutocompleteController.current.abort();
      currentAutocompleteController.current = null;
    }

    if (currentLookupController.current) {
      currentLookupController.current.abort();
      currentLookupController.current = null;
    }
  }

  async function handleSearch(currentSearchText: string) {
    clearCurrentControllers();
    setSearchText(currentSearchText);
    setActiveIndex(-1);
    onTextChange?.(currentSearchText);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (!currentSearchText.trim()) {
      setSearchResults([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      const autocompleteResult = getAutoCompleteSuggestions({
        q: currentSearchText,
        lang: "fr,en",
        in: "countryCode:FRA",
      });

      currentAutocompleteController.current = autocompleteResult.controller;
      const res = await autocompleteResult.result;
      currentAutocompleteController.current = null;

      setSearchResults(res?.items || []);
    }, SEARCH_DEBOUNCE_TIME);
  }

  async function handleSelect(selectResult: Autocomplete) {
    clearCurrentControllers();
    setSearchText(selectResult.address.label);
    setSearchResults([]);
    setActiveIndex(-1);
    onTextChange?.(selectResult.address.label);

    const lookupResponse = getLookupDetails({
      id: selectResult.id,
    });

    currentLookupController.current = lookupResponse.controller;
    const lookupResult = await lookupResponse.result;
    currentLookupController.current = null;

    onLookupResult?.(lookupResult);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!searchResults.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? searchResults.length - 1 : prev - 1));
    } else if (e.key === "Enter" && activeIndex >= 0 && searchResults[activeIndex]) {
      e.preventDefault();
      handleSelect(searchResults[activeIndex]);
    } else if (e.key === "Escape") {
      setSearchResults([]);
      setActiveIndex(-1);
    }
  }

  const isOpen = searchResults.length > 0;

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <Input
        id={id}
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="list"
        className={cn(
          "w-full rounded-full border border-stone-200 focus:border-darkBlueDK focus-visible:ring-darkBlueDK/20 focus-visible:ring-offset-0",
          inputClassName,
        )}
        type="text"
        autoComplete="off"
        placeholder={placeholder || "Rechercher une adresse, une ville…"}
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {isOpen ? (
        <div
          role="listbox"
          className={cn(
            "absolute left-0 z-50 flex w-full min-w-[260px] flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white py-1.5 shadow-elevated",
            direction === "bottom" ? "top-full mt-2" : "bottom-full mb-2",
            dropdownClassName,
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {searchResults.map((result, idx) => (
            <button
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              key={result.id}
              className={cn(
                "flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-sm text-darkBlueDK transition-colors",
                idx === activeIndex ? "bg-[#F7F5F2]" : "hover:bg-[#F7F5F2]",
              )}
              onClick={() => handleSelect(result)}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate">{result.address.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
