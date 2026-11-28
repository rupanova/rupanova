import { useTheme } from '@rupanova/core';
import { Link, Stack } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';

import { previews } from '../previews';

function ThemeToggle() {
  const { isDark, toggleColorScheme } = useTheme();
  return (
    <Pressable
      onPress={toggleColorScheme}
      accessibilityRole="switch"
      accessibilityLabel="Dark mode"
      accessibilityState={{ checked: isDark }}
      className="min-h-touch min-w-touch items-center justify-center rounded-md px-3"
    >
      <Text className="text-primary text-sm font-medium">{isDark ? 'Dark' : 'Light'}</Text>
    </Pressable>
  );
}

export default function Home() {
  return (
    <View className="bg-background flex-1">
      <Stack.Screen options={{ title: 'Rupanova', headerRight: () => <ThemeToggle /> }} />
      <FlatList
        data={previews}
        keyExtractor={(item) => item.name}
        contentContainerClassName="p-4 gap-3"
        renderItem={({ item }) => (
          <Link href={item.href} asChild>
            <Pressable
              accessibilityRole="link"
              className="min-h-touch border-border bg-card justify-center rounded-lg border px-4"
            >
              <Text className="text-card-foreground text-base">{item.title}</Text>
            </Pressable>
          </Link>
        )}
        ListEmptyComponent={
          <View className="border-border bg-card items-center gap-2 rounded-lg border p-6">
            <Text className="text-card-foreground text-lg font-semibold">No components yet</Text>
            <Text className="text-muted-foreground text-center text-sm">
              Add one with /new-component and it shows up here.
            </Text>
          </View>
        }
      />
    </View>
  );
}
