import { useQuery } from "@tanstack/react-query";
import { QueryKeys } from "@api";
import { zipCodeService } from "../zipCodeService";

export function useStates() {
  const { data, isLoading, isError, isRefetching, refetch } = useQuery({
    queryKey: [QueryKeys.useStates],
    queryFn: () => zipCodeService.getStates()
  })

  return {
    isLoading,
    states: data,
    isError,
    isRefetching,
    refetch
  }
}