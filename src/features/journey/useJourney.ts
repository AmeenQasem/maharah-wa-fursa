import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getJourney } from "./journey.functions";

export const JOURNEY_KEY = ["journey"] as const;
export function useJourney() {
  const fetchJourney = useServerFn(getJourney);
  return useQuery({ queryKey: JOURNEY_KEY, queryFn: () => fetchJourney() });
}
export function useRefreshJourney() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: JOURNEY_KEY });
}
export function errorText(error: unknown) {
  return error instanceof Error && /[\u0600-\u06FF]/.test(error.message) ? error.message : "حدث خطأ غير متوقع. حاول مرة أخرى.";
}