import Button from "@/components/ui/Button";
import { View } from "react-native";

export default function uiFeatures() {
  return (
    <View style={{ margin: "auto" }}>
      <Button
        title="Text btn"
        pressEvent={() => {
          return;
        }}
        variant="warning"
      ></Button>
    </View>
  );
}
