import Loading from "@/components/loading";
import { Device } from "@/constants/types";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import "../global.css";

export default function Index() {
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
    return devices.map(device => <li key={device.macAddress}>{device.address}</li>);
  }, [devices])

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Loading loading={loading} />
      <ul>{deviceList}</ul>
    </View>
  );
}
