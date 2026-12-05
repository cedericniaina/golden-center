import { Dimensions } from "react-native";

export default function MOBILE() {
  const data = {
    width: Dimensions.get("screen").width,
    height: Dimensions.get("screen").height,
  };

  return data;
}
