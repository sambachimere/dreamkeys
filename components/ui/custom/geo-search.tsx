import { getAutoCompleteSuggestions, getLookupDetails } from '@/services/client/geo-encoder-service';
import { Autocomplete } from '@/types/lib/HERE/autocomplete';
import { Lookup } from '@/types/lib/HERE/lookup';
import { classNames } from '@/lib/classNames';
import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';

export type GeoSearchProps = {
  onLookupResult?: (lookupResult: Lookup) => void;
  propertyAddres?: string;
  className?: string;
  inputClassname?: string;
  placeholder?: string;
};

const SEARCH_DEBOUNCE_TIME = 250;
let _searchDebouncer: NodeJS.Timeout;

export function GeoSearch({ onLookupResult, propertyAddres, className, inputClassname, placeholder }: GeoSearchProps) {
  const currentAutocompleteController = useRef<AbortController | null>(null);
  const currentLookupController = useRef<AbortController | null>(null);
  const searchBarRef = useRef<HTMLDivElement>(null);

  const [searchText, setSearchText] = useState(propertyAddres || '');
  const [searchResults, setSearchResults] = useState<Autocomplete[]>([]);

  useEffect(() => {
    if (!searchBarRef.current || searchResults.length === 0) {
      window.removeEventListener('click', handleWindowClick);
      return;
    }

    window.addEventListener('click', handleWindowClick);

    return () => {
      window.removeEventListener('click', handleWindowClick);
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
      console.log('searching for: ', currentSearchText);

      const autocompleteResult = getAutoCompleteSuggestions({
        q: currentSearchText,
        lang: 'fr,en',
        in: 'countryCode:FRA',
      });

      currentAutocompleteController.current = autocompleteResult.controller;
      const _searchResult = await autocompleteResult.result;
      currentAutocompleteController.current = null;

      console.log('autocomplete: ', currentSearchText, autocompleteResult);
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

    console.log('lookup: ', selectResult.id, lookupResult);
    onLookupResult?.(lookupResult);
  }

  return (
    <div className={`relative w-full sm:w-96 ${className}`}>
      <Input //
        className={`w-full rounded-full border-[2px] border-[#172D45] focus:border-pinkDK focus-visible:ring-pinkDK/20 focus-visible:ring-offset-0 ${inputClassname}`}
        type="text"
        placeholder={placeholder || 'Rechercher une adresse, un lieu, ...'}
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div //
        className={classNames(
          'absolute -bottom-2 z-50 flex w-full translate-y-full flex-col items-center justify-center',
          'overflow-hidden rounded-[30px] border bg-white shadow-shadowDK',
          searchResults?.length > 0 ? 'visible' : 'hidden',
        )}
        ref={searchBarRef}
        onClick={(e) => e.stopPropagation()}
      >
        {searchResults.map((result) => {
          return (
            <div
              key={result.id}
              className={classNames(
                'flex w-full cursor-pointer flex-row items-center justify-between px-4 py-3',
                ' hover:bg-pinkDK hover:text-white',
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
