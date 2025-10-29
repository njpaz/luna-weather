import { DataType, OnSelectType } from "@/constants/types";
import { RadioButton } from "react-native-paper";

export default function RadioButtonGroup({ data, selected, onSelect }: { data: DataType[], selected: any, onSelect: OnSelectType }) {
  return data.map(({ label, value }: DataType) => (
    <div className="flex items-center" key={value}>
      <RadioButton
        value={value}
        color="#FFF"
        status={ selected === value ? 'checked' : 'unchecked' }
        onPress={() => onSelect(value)}
      />
      {label}
    </div>
  ));
}
