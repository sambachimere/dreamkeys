import { GETAutoCompleteParams, GETAutoCompleteResponse } from "@/types/api/autocomplete";
import { GETLookUpParams, GETLookUpResponse } from "@/types/api/lookup";
import { Autocomplete } from "@/types/lib/HERE/autocomplete";
import axios from "axios";

/**
 * * Calls are done through NextJS api to prevent api key leak
 */
export function getAutoCompleteSuggestions(getAutoCompleteParams: GETAutoCompleteParams) {
  const controller = new AbortController();

  const result = axios
    .get("/api/autocomplete", {
      params: getAutoCompleteParams,
      signal: controller.signal,
    })
    .then((res) => res.data as GETAutoCompleteResponse)
    .catch((err) => {
      console.log(err);
      return { items: [] as Autocomplete[] };
    });

  return {
    result,
    controller,
  };
}

export function getLookupDetails(getLookUpParams: GETLookUpParams) {
  const controller = new AbortController();

  const result = axios
    .get("/api/lookup", {
      params: getLookUpParams,
      signal: controller.signal,
    })
    .then((res) => res.data as GETLookUpResponse)
    .catch((err) => {
      console.log(err);
      return {} as GETLookUpResponse;
    });

  return {
    result,
    controller,
  };
}
