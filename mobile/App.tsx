import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold text-gray-800">
        NotionApp
      </Text>
      <Text className="text-base text-gray-600 mt-2">
        Seu organizador pessoal
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}
