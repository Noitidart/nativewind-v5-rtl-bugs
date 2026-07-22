import './global.css';

import { Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-lg font-bold">Issue 1: TextInput text-left crash</Text>
      <Text className="text-sm text-neutral-500">
        The TextInput below has className="text-left". On unpatched
        react-native-css, this crashes with "undefined is not a function".
      </Text>
      <TextInput
        className="text-left border border-gray-400 px-2 py-2"
        value="This crashes on unpatched react-native-css"
      />
    </View>
  );
}
