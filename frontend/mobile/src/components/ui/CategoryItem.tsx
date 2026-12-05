import { Image } from "expo-image";
import { Text, View } from "react-native";

interface Props {
  iconPath?: string;
  text: string;
}

export default function CategoryItem({ iconPath, text }: Props) {
  return (
    <View>
      {iconPath && <Image source={require(iconPath)} alt={text}></Image>}
      <Text>{text}</Text>
    </View>
  );
}
