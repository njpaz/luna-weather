import { Dispatch, SetStateAction } from "react";

type Coord = {
  lat: number;
  lon: number;
};

type DeviceData = {
  dateutc: number;
  date: string;
  winddir: number;
  windspeedmph: number;
  windgustmph: number;
  maxdailygust: number;
  windgustdir: number;
  winddirAvg2m: number;
  windspdmphAvg2m: number;
  winddirAvg10m: number;
  windspdmphAvg10m: number;
  tempf: number;
  humidity: number
  baromrelin: number;
  baromabsin: number;
  tempinf: number;
  humidityin: number;
  eventrainin: number;
  hourlyrainin: number;
  dailyrainin: number;
  monthlyrainin: number;
  yearlyrainin: number;
  feelsLike: number;
  dewPoint: number;
};

export type Device = {
  macAddress: string;
  address: string;
  coords: Coord;
  lastData: DeviceData;
  name: string;
};

export type AppContext = {
  currentDevice: Device | undefined;
  setCurrentDevice: Dispatch<SetStateAction<Device | undefined>>;
};

export type RootStackParamList = {
  index: undefined;
  Weather: undefined;
  Settings: undefined;
};

export enum TemperatureEnum {
  F = 'F',
  C = 'C'
};

export type SettingsType = {
  temperature: TemperatureEnum;
  setTemperature: Dispatch<SetStateAction<TemperatureEnum>>;
};

export type DataType = { label: string; value: any };
export type OnSelectType = Dispatch<SetStateAction<any>>;
