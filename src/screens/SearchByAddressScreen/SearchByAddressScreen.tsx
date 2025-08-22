import { View } from "react-native";

import { Screen, Text } from "@components";
import { useState } from "react";
import { StateProps } from "@domain";

export function SearchByAddressScreen() {
  const [stateSelected, setStateSelected] = useState<StateProps | null>();
  
  return (
    <Screen title="Buscar CEP" showBackButton>
      <View className="p-5">
        <Text>Está querendo descobrir um CEP, nos dê alguns detalhes e vamos te ajudar</Text>

        <Text className="mt-5">Selecione o estado:</Text>
      </View>
    </Screen>
  );
}