import Loading from "@/components/Loading";
import { AppContext, Device, RootStackParamList } from "@/constants/types";
import { useContext, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import "../global.css";
import Card from "@/components/Card";
import { DeviceContext } from "./_layout";
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'index'>;

export default function IndexScreen({ navigation }: Props) {
  const { setCurrentDevice } = useContext(DeviceContext) as AppContext;

  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);

      try {
        const response = await fetch('http://localhost:5000/api/devices');
        // @ts-ignore
        const data: Device[] = await response.json();

        setDevices(data);
      } catch(err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const deviceList = useMemo(() => {
    return devices.map((device: Device) => <Card key={device.macAddress} title={device.name} body={device.address} buttonText="Current Weather" onPress={() => {
      setCurrentDevice(device);

      return navigation.navigate('weather');
    }} />);
  }, [devices, setCurrentDevice]);

  return (
    <View>
      <Loading loading={loading} />
      <div className="mx-auto my-2">
        {deviceList}
      </div>
    </View>
  );
}
