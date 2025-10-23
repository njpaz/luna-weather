import { useContext } from "react";
import { DeviceContext } from "./_layout";
import { AppContext, RootStackParamList } from "@/constants/types";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

function WeatherItem({ displayedData, title }: { displayedData: string, title?: string }) {
  return (
    <div className="px-3 py-2">
      {title && (
        <h6 className="font-bold md:text-lg lg:text-xl text-gray-900 dark:text-white">
          {title}
        </h6>
      )}

      <p className="my-1 text-gray-500 dark:text-gray-400">{displayedData}</p>
    </div>
  );
}

type Props = NativeStackScreenProps<RootStackParamList, 'weather'>;

export default function WeatherScreen({ navigation }: Props) {
  const { currentDevice } = useContext(DeviceContext) as AppContext;

  if (!currentDevice) return navigation.navigate('index');

  const { lastData } = currentDevice;

  return (
    <div className="p-2 text-gray-500 dark:text-gray-400 block h-screen bg-white dark:bg-gray-800">
      <div className="grid grid-cols-1 gap-4 text-xl">
        <div className="text-8xl m-auto">{lastData.tempf}°F</div>

        <WeatherItem title="Feels Like" displayedData={`${lastData.feelsLike}°F`} />
        <WeatherItem title="Current Pressure" displayedData={`${lastData.baromabsin} inHg`} />
        <WeatherItem title="Current Rain" displayedData={`${lastData.eventrainin} in`} />
        <WeatherItem title="Humidity" displayedData={`${lastData.humidity}%`} />
      </div>
      <div className="text-sm absolute bottom-0">Last retrieved: {lastData.date}</div>
    </div>
  );
}
