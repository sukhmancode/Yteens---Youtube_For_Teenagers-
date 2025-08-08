import axios from "axios";
import { Link } from "expo-router";
import React, { useEffect } from "react";
import { Text, View } from "react-native";
import { SafeAreaView,useSafeAreaInsets } from "react-native-safe-area-context";

export default function Page() {
const insets = useSafeAreaInsets();
  return (
    <SafeAreaView className="flex flex-1" style={{paddingTop:insets.top}}>
      <Header />
    </SafeAreaView>
  );
}

useEffect(() => {
  const getAllVideos = async() => {
    const { data } = await axios.get(`https://api-yteens.onrender.com/video`);
    console.log(data);
  }
  getAllVideos();
})


function Header() {
  return (
    <View>
      <View className="px-4 lg:px-6 h-14 flex items-center flex-row justify-between ">
        <Link className="font-bold flex-1 items-center justify-center" href="/">
          YTEENS
        </Link>
        <View className="">
          <Link
            className="text-md font-medium hover:underline web:underline-offset-4"
            href="https://www.papareact.com/course"
          >
          </Link>
        </View>
      </View>
    </View>
  );
}

function Content() {
  return (
    <View>
      
    </View>
  )
}