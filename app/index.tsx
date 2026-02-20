import { useAppSelector } from "@shared/store/store";
import { Text, View } from "react-native";

export default function Index() {

  const theme = useAppSelector((state) => state.theme)
  console.log(theme)

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
