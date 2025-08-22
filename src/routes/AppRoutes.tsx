import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Host } from "react-native-portalize";

import { HomeScreen, ZipCodeDetailsScreen, SearchByAddressScreen } from "@screens";

export type AppStackParamsList = {
  HomeScreen: undefined;
  ZipCodeDetailsScreen: {
    zipCode: string;
  };
  SearchByAddressScreen: undefined;
}

const Stack = createNativeStackNavigator<AppStackParamsList>();

export function AppRoutes() {
  return (
    <NavigationContainer>
      <Host>
        <Stack.Navigator screenOptions={{ headerShown: false, fullScreenGestureEnabled: true }}>
          <Stack.Screen name="HomeScreen" component={HomeScreen}/>
          <Stack.Screen name="ZipCodeDetailsScreen" component={ZipCodeDetailsScreen}/>
          <Stack.Screen name="SearchByAddressScreen" component={SearchByAddressScreen}/>
        </Stack.Navigator>
      </Host>
    </NavigationContainer>
  )
}
