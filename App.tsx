import './global.css';

import { Button, I18nManager, Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-lg font-bold">Issue 3: text-start dropped</Text>
      <Text className="text-sm text-neutral-500">
        The box below has className="text-start". In RTL it should align
        right. On unpatched react-native-css, text-start is silently
        dropped and no alignment is applied.
      </Text>
      <Text className="text-base">I18nManager.isRTL: {String(I18nManager.isRTL)}</Text>
      <Button title="Force RTL (restart required)" onPress={() => I18nManager.forceRTL(true)} />
      <Button title="Disable RTL (restart required)" onPress={() => I18nManager.forceRTL(false)} />
      <Text className="border border-gray-400 px-4 py-3 text-start text-lg">
        text-start — should align right in RTL
      </Text>
    </View>
  );
}
