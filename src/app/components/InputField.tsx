import { Ionicons } from "@expo/vector-icons";
import { Text, TextInput, View } from "react-native";

 const InputField = ({
    label,
    icon,
    value,
    onChangeText,
    placeholder,
    secure = false,
    editable = true,
  }: {
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    secure?: boolean;
    editable?: boolean;
  }) => (
    <View className="mb-4">
      <Text className="text-sm font-medium text-gray-700 mb-2">{label}</Text>
      <View className="flex-row items-center bg-gray-50 rounded-xl px-2 py-2 border border-gray-200">
        <Ionicons name={icon} size={20} color="#6B7280" />
        <TextInput
          autoCapitalize="none"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          className="flex-1 ml-3 text-gray-700"
          secureTextEntry={secure}
          editable={editable}
        />
      </View>
    </View>
  );
  export default InputField