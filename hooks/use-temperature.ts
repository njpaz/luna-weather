import { TemperatureEnum } from "@/constants/types";
import { getItem } from "@/utils/AsyncStorage";
import { useEffect, useState } from "react";

export default function useTemperature() {
  const [temperature, setTemperature] = useState(TemperatureEnum.F);

  useEffect(() => {
    (async () => {
      const storedTemperature = await getItem('temperature');
      setTemperature(storedTemperature);
    })();
  }, []);

  return temperature;
}
