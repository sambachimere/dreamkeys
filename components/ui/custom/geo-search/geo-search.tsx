import { getAutoCompleteSuggestions, getLookupDetails } from "@/services/client/geo-encoder-service";
import { Autocomplete } from "@/types/lib/HERE/autocomplete";
import { Lookup } from "@/types/lib/HERE/lookup";
import { classNames } from "@/lib/classNames";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type GeoSearchProps = {
  onLookupResult?: (lookupResult: Lookup) => void;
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
let _searchDebouncer: NodeJS.Timeout;

export function GeoSearch({
  defaultValue,
  propertyAddres,
  className,
  inputClassName,
  dropdownClassName,
  placeholder,
  direction = "bottom",
  onLookupResult,
}: GeoSearchProps) {
  const currentAutocompleteController = useRef<AbortController | null>(null);
  const currentLookupController = useRef<AbortController | null>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);

  const [searchText, setSearchText] = useState(propertyAddres || "");
  const [searchResults, setSearchResults] = useState<Autocomplete[]>([]);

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
        console.warn("No result found for :", defaultValue, selectResult);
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
    if (!searchBarRef.current || searchResults.length === 0) {
      window.removeEventListener("click", handleWindowClick);
      return;
    }

    window.addEventListener("click", handleWindowClick);

    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, [searchBarRef.current, searchResults]);

  function handleWindowClick(this: Window, e: MouseEvent) {
    if (!searchBarRef.current) {
      return;
    }

    if (!searchBarRef.current.contains(e.target as Node)) {
      setSearchResults([]);
      return;
    }
  }

  function _clearCurrentControllersIfExist() {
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
    _clearCurrentControllersIfExist();
    setSearchText(currentSearchText);

    if (_searchDebouncer) {
      clearTimeout(_searchDebouncer);
    }

    if (!currentSearchText) {
      setSearchResults([]);
      return;
    }

    _searchDebouncer = setTimeout(async () => {
      console.log("searching for: ", currentSearchText);

      const autocompleteResult = getAutoCompleteSuggestions({
        q: currentSearchText,
        lang: "fr,en",
        in: "countryCode:FRA",
      });

      currentAutocompleteController.current = autocompleteResult.controller;
      const _searchResult = await autocompleteResult.result;
      currentAutocompleteController.current = null;

      console.log("autocomplete: ", currentSearchText, autocompleteResult);
      setSearchResults(_searchResult.items);
    }, SEARCH_DEBOUNCE_TIME);
  }

  async function handleSelect(selectResult: Autocomplete) {
    _clearCurrentControllersIfExist();
    setSearchText(selectResult.address.label);
    setSearchResults([]);

    const lookupResponse = getLookupDetails({
      id: selectResult.id,
    });

    currentLookupController.current = lookupResponse.controller;
    const lookupResult = await lookupResponse.result;
    currentLookupController.current = null;

    console.log("lookup: ", selectResult.id, lookupResult);
    onLookupResult?.(lookupResult);
  }

  return (
    <div className={cn("relative w-full", className)}>
      <Input //
        className={cn(
          "w-full rounded-full border-[2px] border-[#172D45] focus:border-pinkDK focus-visible:ring-pinkDK/0 focus-visible:ring-offset-0",
          inputClassName,
        )}
        type="text"
        placeholder={placeholder || "Rechercher une adresse, un lieu, ..."}
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div //
        className={classNames(
          "absolute z-50 flex w-full items-center justify-center",
          "overflow-hidden rounded-[30px] border bg-white shadow-shadowDK",
          direction === "bottom" ? "-bottom-2 translate-y-full flex-col" : "-top-2 -translate-y-full flex-col-reverse",
          searchResults?.length > 0 ? "visible" : "hidden",
          dropdownClassName,
        )}
        ref={searchBarRef}
        onClick={(e) => e.stopPropagation()}
      >
        {searchResults.map((result) => {
          return (
            <div
              key={result.id}
              className={classNames(
                "flex w-full cursor-pointer flex-row items-center justify-between px-4 py-3",
                " hover:bg-pinkDK hover:text-white",
              )}
              onClick={() => handleSelect(result)}
            >
              <p>{result.address.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
