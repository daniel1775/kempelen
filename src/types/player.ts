import { useCreatePlayerForm } from '@/hooks/form/player/useCreatePlayerForm';
import z from 'zod';

export type TypePlayerToCreate = {
    name: string;
    chessProfileUrl?: string;
    elo: number;
    imageUrl?: string;
};

export type TypePlayer = {
    id: string;
    name: string;
    chessProfileUrl?: string;
    elo: number;
    imageUrl?: string;
};

export type TypeRoundPlayer = {
    playerId: string;
    color: 'white' | 'black';
    result: number;
};

export type TypeFormPlayerFieldsName =
    'name' | 'chessProfileUrl' | 'elo' | 'imageUrl';

export type TypeUseCreatePlayerForm = ReturnType<typeof useCreatePlayerForm>;

export type TypeKindPlayer = 'manual' | 'online';

export const PlayerResponseSchema = z.object({
    id: z.number(),
    name: z.string(),
    elo: z.number(),
    image: z.string().nullable(),
    chess_profile: z.string().nullable(),
    device_id: z.string(),
});

export type TypePlayerResponse = z.infer<typeof PlayerResponseSchema>;
