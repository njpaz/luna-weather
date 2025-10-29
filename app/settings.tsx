import RadioButtonGroup from "@/components/RadioButtonGroup";
import { DataType, OnSelectType, SettingsType, TemperatureEnum } from "@/constants/types";
import { SettingsContext } from "@/utils/SettingsContext";
import { Text } from "@react-navigation/elements";
import { Dispatch, SetStateAction, useContext, useState } from "react";
import { Modal, Pressable, View } from "react-native";

function SettingsModal({ modalVisible, setModalVisible, title, data, selected, onSelect }: { modalVisible: boolean, setModalVisible: Dispatch<SetStateAction<boolean>>, title: string, data: DataType[], selected: any, onSelect: OnSelectType }) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(false);
      }}>
      <View className="flex-1 justify-center items-center">
        <View className="m-4 bg-white dark:bg-gray-800 dark:color-white items-start rounded-md p-4 w-5/6">
          <h2 className="font-bold md:text-lg lg:text-xl mb-4">{title}</h2>

          <div className="mb-4">
            <RadioButtonGroup data={data} selected={selected} onSelect={onSelect} />
          </div>

          <Pressable
            className="text-right self-end justify-self-end"
            onPress={() => setModalVisible(false)}>
            <Text>Save</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

export default function SettingsScreen() {
  const { temperature, setTemperature } = useContext(SettingsContext) as SettingsType;
  const [modalVisible, setModalVisible] = useState(false);

  const tempData = [
    { label: 'F', value: TemperatureEnum.F },
    { label: 'C', value: TemperatureEnum.C },
  ];

  return (
    <View className="p-2 text-gray-500 dark:text-gray-400">
      <SettingsModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        title="Temperature"
        data={tempData}
        selected={temperature}
        onSelect={setTemperature}
      />
      <Pressable className="px-3 py-2 border-b dark:border-white" onPress={() => setModalVisible(true)}>
        <h2 className="font-bold md:text-lg lg:text-xl">Temperature</h2>
        <Text>{temperature}</Text>
      </Pressable>
    </View>
  );
}
