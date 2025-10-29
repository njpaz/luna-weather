import { useContext, useMemo } from "react";
import { DeviceContext } from "./_layout";
import { AppContext, Device, RootStackParamList, TemperatureEnum } from "@/constants/types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import useTemperature from "@/hooks/use-temperature";
import { formatFtoC } from "@/utils/formatNumber";

function WeatherItem({ displayedData, title }: { displayedData: string, title?: string }) {
  return (
    <div className="px-3 py-2">
      {title && (
        <h6 className="font-bold md:text-lg lg:text-xl">
          {title}
        </h6>
      )}

      <p className="my-1 text-gray-500 dark:text-gray-400">{displayedData}</p>
    </div>
  );
}

type Props = NativeStackScreenProps<RootStackParamList, 'Weather'>;

export default function WeatherScreen({ navigation }: Props) {
  const { currentDevice } = useContext(DeviceContext) as AppContext;
  const temperature = useTemperature();
  const isC = useMemo(() => temperature === TemperatureEnum.C, [temperature]);

  const { lastData } = currentDevice as Device;

  const displayedTemp = useMemo(() => {
    if (isC) {
      return `${formatFtoC(lastData.tempf)}°C`;
    } else {
      return `${lastData.tempf}°F`;
    }
  }, [lastData.tempf, isC]);

  const displayedFeelsLike = useMemo(() => {
    if (isC) {
      return `${formatFtoC(lastData.feelsLike)}°C`;
    } else {
      return `${lastData.feelsLike}°F`;
    }
  }, [lastData.feelsLike, isC]);

  if (!currentDevice) return navigation.navigate('index');

  return (
    <div className="p-2 block">
      <div className="grid grid-cols-1 gap-4 text-xl text-gray-900 dark:text-white">
        <div className="text-8xl m-auto my-2">{displayedTemp}</div>

        <WeatherItem title="Feels Like" displayedData={displayedFeelsLike} />
        <WeatherItem title="Current Pressure" displayedData={`${lastData.baromabsin} inHg`} />
        <WeatherItem title="Current Rain" displayedData={`${lastData.eventrainin} in`} />
        <WeatherItem title="Humidity" displayedData={`${lastData.humidity}%`} />
      </div>
      <div className="text-sm absolute text-gray-500 dark:text-gray-400 bottom-0">Last retrieved: {lastData.date}</div>
    </div>
  );
}
