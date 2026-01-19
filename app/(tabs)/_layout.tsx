import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textTertiary,
      }}
    >  
      <Tabs.Screen name="index" 
      options={{ 
        title: 'inicio',
        tabBarIcon: ({color, focused}) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
        ),
         }} 
         />

      <Tabs.Screen name="buscar" 
      options={{ 
        title: 'buscar',
        tabBarIcon: ({color, focused}) => (
            <Ionicons name={focused ? 'search' : 'search-outline'} size={24} color={color} />
        ),
        }} />


      <Tabs.Screen name="agendamento" 
      options={{ 
        title: 'agendamento',
        tabBarIcon: ({color, focused}) => (
            <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={24} color={color} />
        ),
        }} />
      <Tabs.Screen name="menu" 
      options={{ title: 'menu',
        tabBarIcon: ({color, focused}) => (
            <Ionicons name={focused ? 'menu' : 'menu-outline'} size={24} color={color} />
        ),
       }} />     
    </Tabs>
  );
}
