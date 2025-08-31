export interface WBTariffResponse {
    data: TariffData;
    error: boolean;
    errorText: string | null;
}

export interface TariffData {
    dtFrom: string;
    dtTo: string;
    boxes: BoxTariff[];
}

export interface BoxTariff {
    id: number;
    name: string;
    volumeFrom: number;
    volumeTo: number;
    coefficient: number;
}