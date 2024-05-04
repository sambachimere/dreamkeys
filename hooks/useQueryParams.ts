import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

export type AppartementQueryParams = {
  locationQuery?: string;
  rentMin?: string;
  rentMax?: string;
  surfaceMin?: string;
  surfaceMax?: string;
  nbRooms?: string;
  nbFloorMin?: string;
  nbFloorMax?: string;
  furnitures?: string;
  hasElevator?: string;
  hasGarage?: string;
  sortBy?: string;
};

export type QuerySearchParams = AppartementQueryParams;

export default function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryParamsObject = useMemo(() => {
    const obj: QuerySearchParams = {};

    for (const [key, value] of searchParams) {
      obj[key] = value;
    }

    return obj;
  }, [searchParams]);

  const queryParamsString = useMemo(() => {
    return searchParams.toString();
  }, [searchParams]);

  function _updateQueryParams(queryParams: Partial<QuerySearchParams>) {
    const params = new URLSearchParams(searchParams.toString());

    for (const key in queryParams) {
      const value = queryParams[key];

      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    router.push(pathname + "?" + params.toString());
  }

  /**
   * Pure JS version for updating query params
   * @param key
   * @param value
   */
  function updateQueryParams(queryParams: Partial<QuerySearchParams>) {
    const url = new URL(window.location.href);

    for (const key in queryParams) {
      const value = queryParams[key];

      if (!value) {
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, value);
      }
    }

    window.history.pushState(null, "", url.toString());
  }

  return { queryParamsObject, queryParamsString, updateQueryParams };
}
