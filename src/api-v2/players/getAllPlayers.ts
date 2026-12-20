import DeviceInfo from 'react-native-device-info';
import z from 'zod';

import { PlayerResponseSchema } from '@/src/types/player';
import { api } from '@/src/utils/axios';

export const getAllPlayers = async () => {
    const deviceId = await DeviceInfo.getUniqueId();
    const res = await api.get(`players?device_id=${deviceId}`);

    return z.array(PlayerResponseSchema).parse(res.data);
};
