import { getAutoCompleteSuggestions, getLookupDetails } from "@/services/client/geo-encoder-service";
import { Autocomplete } from "@/types/lib/HERE/autocomplete";
import { Lookup } from "@/types/lib/HERE/lookup";
import { classNames } from "@/lib/classNames";
import { useRef, useState } from "react";
import { Input } from "./input";

export type GeoSearchProps = {
  onLookupResult?: (lookupResult: Lookup) => void;
  propertyAddres?: string;
  className?: string;
  inputClassname?: string;
  placeholder?: string;
};

let _searchDebouncer: NodeJS.Timeout;

export function GeoSearch({ onLookupResult, propertyAddres, className, inputClassname, placeholder }: GeoSearchProps) {
  const currentAutocompleteController = useRef<AbortController | null>(null);
  const currentLookupController = useRef<AbortController | null>(null);

  const [searchText, setSearchText] = useState(propertyAddres || "");
  const [searchResults, setSearchResults] = useState<Autocomplete[]>([]);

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

  async function handleSearch(searchText: string) {
    _clearCurrentControllersIfExist();
    setSearchText(searchText);

    if (_searchDebouncer) {
      clearTimeout(_searchDebouncer);
    }

    if (!searchText) {
      return;
    }

    _searchDebouncer = setTimeout(async () => {
      console.log("searching for: ", searchText);

      const autocompleteResult = getAutoCompleteSuggestions({
        q: searchText,
        lang: "fr,en",
        in: "countryCode:FRA",
      });

      currentAutocompleteController.current = autocompleteResult.controller;
      const _searchResult = await autocompleteResult.result;
      currentAutocompleteController.current = null;

      console.log("autocomplete: ", searchText, autocompleteResult);
      setSearchResults(_searchResult.items);
    }, 500);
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
    <div className={`relative w-full sm:w-96 ${className}`}>
      <Input //
        className={`rounded-full w-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 focus-visible:ring-pinkDK/20 focus:border-pinkDK ${inputClassname}`}
        type="text"
        placeholder={placeholder || "Rechercher une adresse, un lieu, ..."}
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="absolute top"></div>

      <div //
        className={classNames(
          "z-50 absolute -bottom-2 w-full translate-y-full flex flex-col justify-center items-center",
          "rounded-[30px] border bg-white overflow-hidden shadow-shadowDK",
          searchResults?.length > 0 ? "visible" : "hidden"
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {searchResults.map((result) => {
          return (
            <div
              key={result.id}
              className={classNames(
                "flex flex-row justify-between items-center w-full py-3 px-4 cursor-pointer",
                " hover:bg-pinkDK hover:text-white"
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
