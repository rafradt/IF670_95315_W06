import { View, Text, TextInput } from "react-native";

export function CustomTextInput({ value, onChange }: any) {
  return (
    <View style={{ width: 200 }}>
      <Text>Name</Text>
      <TextInput
        placeholder="Input your name"
        style={{
          borderColor: "black",
          borderWidth: 1,
          padding: 10,
          borderRadius: 8
        }}
        value={value}
        onChangeText={onChange}
      />
    </View>
  );
}

export function NIMInput({ value, onChange }: any) {
  return (
    <View style={{ width: 200 }}>
      <Text>NIM</Text>
      <TextInput
        placeholder="Input your NIM / Student ID"
        style={{
          borderColor: "black",
          borderWidth: 1,
          padding: 10,
          borderRadius: 8
        }}
        value={value}
        onChangeText={onChange}
        keyboardType="numeric"
      />
    </View>
  );
}