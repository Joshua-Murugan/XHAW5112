import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#001489',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'Empowering the Nation',
            headerShown: true
          }} 
        />
        <Stack.Screen 
          name="six-month-courses" 
          options={{ title: 'Six-Month Courses' }} 
        />
        <Stack.Screen 
          name="six-week-courses" 
          options={{ title: 'Six-Week Courses' }} 
        />
        <Stack.Screen 
          name="course/[id]" 
          options={{ title: 'Course Details' }} 
        />
        <Stack.Screen 
          name="calculate-fees" 
          options={{ title: 'Calculate Fees' }} 
        />
        <Stack.Screen 
          name="contact" 
          options={{ title: 'Contact Us' }} 
        />
      </Stack>
    </>
  );
}
