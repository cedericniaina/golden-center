import Card from "@/components/layout/Card";
import Categories from "@/components/layout/Categories";
import Hero from "@/components/layout/Hero";
import Button from "@/components/ui/Button";
import { Image } from "expo-image";
import { Home } from "lucide-react-native";
import { View } from "react-native";

const allCategories = [
  {
    text: "Begin",
    icon: <Home></Home>,
  },
  {
    text: "Home",
    icon: <Home></Home>,
  },
  {
    text: "Home",
    icon: <Home></Home>,
  },
  {
    text: "Home",
    icon: <Home></Home>,
  },
  {
    text: "Home",
    icon: (
      <Image
        source={require("@/assets/images/icon.png")}
        style={{ width: 40, height: 40 }}
        alt="test"
      ></Image>
    ),
  },
  {
    text: "End",
    icon: <Home></Home>,
  },
];
export default function uiFeatures() {
  return (
    <View>
      <Hero
        imagesrc={{ uri: "http://10.0.2.2:3001/image" }}
        title="Title"
        description="Test"
      ></Hero>
      <Button
        title="Text btn"
        pressEvent={() => {
          return;
        }}
        variant="warning"
      ></Button>
      {/* <CategoryItem text="Home" icon={<Home></Home>}></CategoryItem> */}
      <Categories data={allCategories}></Categories>
      <View
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Card
          imagesrc={{ uri: "http://10.0.2.2:3001/image" }}
          title="Title"
          // price="25.55"
          card={false}
        ></Card>
        <Card
          imagesrc={{ uri: "http://10.0.2.2:3001/image" }}
          title="Title tres long tre lon long long"
          price="25.55"
          card={false}
        ></Card>
      </View>
    </View>
  );
}
