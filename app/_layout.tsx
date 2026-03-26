import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerTitle: "Atividade React Hooks Expo Router", headerTitleAlign: 'center' }} />
    </CartProvider>
  );
}