import './global.css';

import { Button, I18nManager, Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-lg font-bold">Issue 2: rtl: variant dropped</Text>
      <Text className="text-sm text-neutral-500">
        The box below has className="rtl:bg-amber-400". When RTL is forced,
        it should turn amber. On unpatched react-native-css, it stays blue
        because the rtl: variant rule is silently dropped during compilation.
      </Text>
      <Text className="text-base">I18nManager.isRTL: {String(I18nManager.isRTL)}</Text>
      <Button title="Force RTL (restart required)" onPress={() => I18nManager.forceRTL(true)} />
      <Button title="Disable RTL (restart required)" onPress={() => I18nManager.forceRTL(false)} />
      <Text className="rounded bg-blue-200 px-4 py-3 text-lg rtl:bg-amber-400">
        Should be amber when RTL
      </Text>
    </View>
  );
}
