import Loading from "@/components/loading";
import { Device } from "@/constants/types";
import { useContext, useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import "../global.css";
import Card from "@/components/card";
import { useNavigation } from "@react-navigation/native";
import { DeviceContext } from "./_layout";

export default function Index() {
  const navigation = useNavigation();
  const { setCurrentDevice } = useContext(DeviceContext);

  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/devices')
      .then(response => {
        if (response.ok) {
          return response.json();
        }

        throw response;
      })
      .then(json => {
        setDevices(json);
      })
      .catch(err => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const deviceList = useMemo(() => {
    return devices.map(device => <Card key={device.macAddress} title={device.name} body={device.address} buttonText="Current Weather" onPress={() => {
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
