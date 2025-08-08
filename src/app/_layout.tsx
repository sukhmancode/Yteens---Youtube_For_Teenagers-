import { getUserId } from "@/lib/auth";
import { Redirect, Slot, usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import '../global.css'

export default function RootLayout() {
  const [userId, setUserId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const pathname = usePathname(); 

  useEffect(() => {
    const check = async () => {
      const id = await getUserId();
      console.log("USER ID FOUND:", id);
      setUserId(id);
      setChecked(true);
    };
    check();
  }, []);

  if (!checked) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color={"blue"} />
      </View>
    );
  }

  const isAuthScreen = pathname === "/sign-up" || pathname === "/sign-in";

  if (!userId && !isAuthScreen) {
    return <Redirect href="/sign-up"/>;
  }

  if (userId && isAuthScreen) {
    return <Redirect href="/" />;
  }

  return <Slot />;
}
