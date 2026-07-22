import './global.css';

import { Button, I18nManager, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white p-6">
      <Text className="text-lg font-bold">
        I18nManager.isRTL: {String(I18nManager.isRTL)}
      </Text>

      <Button
        title="Force RTL (restart required)"
        onPress={() => I18nManager.forceRTL(true)}
      />
      <Button
        title="Disable RTL (restart required)"
        onPress={() => I18nManager.forceRTL(false)}
      />

      {/* Issue 1: text-left on TextInput crashes */}
      <View className="w-full gap-1">
        <Text className="text-sm text-neutral-500">
          Issue 1: text-left on TextInput (crashes on current version)
        </Text>
        {/* Uncomment to reproduce the crash: */}
        {/* <TextInput className="text-left border border-gray-400 px-2 py-1" value="This crashes" /> */}
      </View>

      {/* Issue 2: rtl: variant silently dropped */}
      <View className="w-full gap-1">
        <Text className="text-sm text-neutral-500">
          Issue 2: rtl:bg-amber-400 (should be amber when RTL — stays blue)
        </Text>
        <Text className="rounded bg-blue-200 px-2 py-1 text-lg rtl:bg-amber-400">
          rtl:bg-amber-400 test
        </Text>
      </View>

      {/* Issue 3: text-start silently dropped */}
      <View className="w-full gap-1">
        <Text className="text-sm text-neutral-500">
          Issue 3: text-start (should align right in RTL — no alignment applied)
        </Text>
        <Text className="border border-gray-400 px-2 py-1 text-start">
          text-start test
        </Text>
      </View>
    </View>
  );
}
