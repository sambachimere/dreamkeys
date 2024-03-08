import {
  getAutoCompleteSuggestions,
  getLookupDetails,
} from '@/services/client/geo-encoder-service';
import { Autocomplete } from '@/types/lib/HERE/autocomplete';
import { Lookup } from '@/types/lib/HERE/lookup';
import { classNames } from '@/lib/classNames';
import { useRef, useState } from 'react';
import { Input } from '@/components/ui/input';

export type GeoSearchProps = {
  onLookupResult?: (lookupResult: Lookup) => void;
  propertyAddres?: string;
  className?: string;
  inputClassname?: string;
  placeholder?: string;
};

let _searchDebouncer: NodeJS.Timeout;

export function GeoSearch({
  onLookupResult,
  propertyAddres,
  className,
  inputClassname,
  placeholder,
}: GeoSearchProps) {
  const currentAutocompleteController = useRef<AbortController | null>(null);
  const currentLookupController = useRef<AbortController | null>(null);

  const [searchText, setSearchText] = useState(propertyAddres || '');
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
      console.log('searching for: ', searchText);

      const autocompleteResult = getAutoCompleteSuggestions({
        q: searchText,
        lang: 'fr,en',
        in: 'countryCode:FRA',
      });

      currentAutocompleteController.current = autocompleteResult.controller;
      const _searchResult = await autocompleteResult.result;
      currentAutocompleteController.current = null;

      console.log('autocomplete: ', searchText, autocompleteResult);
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

    console.log('lookup: ', selectResult.id, lookupResult);
    onLookupResult?.(lookupResult);
  }

  return (
    <div className={`relative w-full sm:w-96 ${className}`}>
      <Input //
        className={`focus:border-pinkDK focus-visible:ring-pinkDK/20 w-full rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 ${inputClassname}`}
        type="text"
        placeholder={placeholder || 'Rechercher une adresse, un lieu, ...'}
        value={searchText}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="top absolute"></div>

      <div //
        className={classNames(
          'absolute -bottom-2 z-50 flex w-full translate-y-full flex-col items-center justify-center',
          'shadow-shadowDK overflow-hidden rounded-[30px] border bg-white',
          searchResults?.length > 0 ? 'visible' : 'hidden',
        )}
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
