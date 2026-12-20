import { useQuery } from '@tanstack/react-query';

import { getAllPlayers } from '@/src/api-v2/players/getAllPlayers';

export const useGetAllPlayers = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['allPlayers'],
        queryFn: async () => {
            const response = await getAllPlayers();
            return response;
        },
        staleTime: 1000 * 60 * 60,
    });

    return { allPlayersData: data, isLoading, error };
};
