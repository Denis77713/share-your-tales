import { useTheme } from "@shared/hooks/use-theme";
import { TYPOGRAPHY } from "@shared/index";
import { useAppSelector } from "@shared/store/store";
import { getStyles } from "@shared/styles/style-app";
import { Text, View } from "react-native";

export default function Index() {

  const theme = useAppSelector((state) => state.theme)
  const styles = useTheme(getStyles);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.color.text.textDisabled }}>
      <Text style={styles.container}>
        Заголовок жирным Outfit
      </Text>
      <Text style={TYPOGRAPHY.body_3_medium_14pt}>
        Обычный текст Outfit Regular
      </Text>
      <Text style={TYPOGRAPHY.title_1_regular_55pt}>
        Title 1_Regular_55pt
      </Text>
    </View>
  );
}
