import { useQuery } from '@tanstack/react-query';

import { getAllPlayers } from '@/src/api-v2/players/getAllPlayers';
import type { TypePlayer } from '@/src/types/player';

export const useGetAllPlayers = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['allPlayers'],
        queryFn: async (): Promise<TypePlayer[]> => {
            const response = await getAllPlayers();
            return response.map((player) => ({
                id: String(player.id),
                name: player.name,
                elo: player.elo,
                imageUrl: player.image ?? undefined,
                chessProfileUrl: player.chess_profile ?? undefined,
            }));
        },
        staleTime: 1000 * 60 * 60,
    });

    return { allPlayersData: data, isLoading, error };
};
