import { Pressable, StyleSheet, Text } from "react-native";

interface Props {
  title: string;
  pressEvent?: () => void | null;
  variant?: "default" | "accent" | "warning" | "success" | "error";
}
export default function Button({ title, pressEvent, variant }: Props) {
  return (
    <Pressable
      onPress={pressEvent}
      style={[
        style.btnBase,
        variant == "accent"
          ? style.btnAccent
          : variant == "success"
            ? style.btnSuccess
            : variant == "warning"
              ? style.btnWarning
              : variant == "error"
                ? style.btnError
                : style.btnBefault,
      ]}
    >
      <Text style={style.btnText}>{title}</Text>
    </Pressable>
  );
}

const style = StyleSheet.create({
  btnBase: {
    display: "flex",
    borderWidth: 1,
    borderColor: "#E9E2D4",
    borderRadius: 5,
    minWidth: 100,
    maxWidth: 150,
    maxHeight: 40,
  },
  btnAccent: {
    backgroundColor: "#C8A24A",
  },
  btnWarning: {
    backgroundColor: "#8A5A14",
  },
  btnSuccess: {
    backgroundColor: "#1b7a4b",
  },
  btnError: {
    backgroundColor: "#b23a2c",
  },
  btnBefault: {
    backgroundColor: "#fAF7F0",
    borderColor: "#15120e",
  },

  btnText: {
    margin: "auto",
    textAlign: "center",
    paddingInline: 20,
    paddingBlock: 10,
  },
});
