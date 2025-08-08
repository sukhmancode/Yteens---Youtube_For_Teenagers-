import React, { useEffect, useState } from "react";
import { Alert, SafeAreaView, Text, TouchableOpacity, View,TextInput,Image,ScrollView,Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Page() {
  const [user,setUser] = useState(null);
  const [userName, setUserName] = useState("");
  const [channelDetails,setchannelDetails] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive"},
    ]);
  };

  const updateUser = async() => {
    if(!user) return;
    setIsUpdating(true)
    try {
      await user.update({firstName: userName});
      setModalVisible(false); 
      Alert.alert("Success", "Username updated successfully");
    }
    catch (err) {
      console.error("Error updating name", err);
      Alert.alert("Error", "Failed to update name.");
    }
    finally {
      setIsUpdating(false);
    }
  }

  useEffect(() => {
    const getUserById = async() => {
  const userId = await AsyncStorage.getItem('userId')
      const response = await axios.get(`https://api-yteens.onrender.com/user/getDetail/${userId}`)
      const data = await response.data;
      setUser(data);
      setUserName(data.userName)
      console.log(data);
    }
    const getChannelById = async() => {
      const channelId = await AsyncStorage.getItem("channelId");
      console.log(channelId);
      
      const { data } = await axios.get(`https://api-yteens.onrender.com/channel/getById/${channelId}`)
      console.log("Channel data:", data);
      setchannelDetails(data)
    }
    getUserById();
    getChannelById();
  },[])
  return (
    <SafeAreaView className="flex flex-1 ">
      <ScrollView contentContainerStyle={{padding:20}}>

      <Text className="text-2xl font-bold mb-4">Profile</Text>

      {user ? (
        <>
        <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 w-full">
          <View className="flex-row items-center gap-4">
          {user?.imageUrl && (
            <Image
              source={{ uri: user.imageUrl }}
              style={{ width: 50, height: 50, borderRadius: 50 }}
            />
          )}
            <View>
              <Text className="mb-2 text-gray-700 font-semibold">
               {user.userName || "Anonymous"}
              </Text>
              <Text className="mb-2 text-gray-700 font-semibold">
               {user.email || "Anonymous"}
              </Text>
              <Text className="mb-2 text-gray-700 font-light">
               
              Member Since <Text className="text-blue-500"> {new Date(user.createdAt).toLocaleDateString()}</Text>
              </Text>
            </View>
          </View>
       
         </View>
        </>
      ) : (
        <Text className="mb-6 text-gray-400">Loading user...</Text>
      )}
{channelDetails && (
  <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 w-full mt-4 items-center">
    <Image
      source={{
        uri: channelDetails.profileImage || 
             "https://via.placeholder.com/80x80.png?text=Channel"
      }}
      style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 10 }}
    />

    <Text className="text-lg font-bold">{channelDetails.name}</Text>

    <Text className="text-gray-500 mb-2">
      {channelDetails.tagline || "Welcome to my channel!"}
    </Text>

    <Text className="text-gray-500">
      Subscribers: {channelDetails.subscribers.count}
    </Text>
    <Text className="text-gray-500">
      Videos: {channelDetails.videos.length}
    </Text>
  </View>
)}


      <View className="mb-6">
   
      </View>
      <View className="w-full">
      <Text className="text-lg mb-2 font-semibold text-gray-900">
          Account Settings
        </Text>
        <View className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full">
          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100"
          onPress={() => setModalVisible(true)}>
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="person-outline" size={20} color={"#3b82f6"}/>
              </View>
              <Text className="text-gray-900 font-m">Edit Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={"#6B7280"} />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="notifications-outline" size={20} color={"#10B981"}/>
              </View>
              <Text className="text-gray-900 font-m">Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={"#6B7280"} />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100" onPressOut={() => router.push("/managelisting")}>
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-purple-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="settings-outline" size={20} color={"#8B5CF6"}/>
              </View>
              <Text className="text-gray-900 font-m">My Listings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={"#6B7280"} />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <View className="w-10 h-10 bg-orange-100 rounded-full items-center justify-center mr-3">
                <Ionicons name="help-circle-outline" size={20} color={"#f59e0b"}/>
              </View>
              <Text className="text-gray-900 font-m">Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={"#6B7280"} />
          </TouchableOpacity>
        </View>
      </View>


      <View className="mt-5">
        <TouchableOpacity className="bg-red-600 rounded-2xl" onPress={handleSignOut}>
          <View className="flex items-center gap-2 justify-center flex-row p-3">
            <Ionicons name="log-in-outline" size={20} color={"#fff"} />
            <Text className="text-white text-2xl">Sign Out</Text>
          </View>
        </TouchableOpacity>
      </View>

        <Modal 
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
      <View className="flex-1 justify-center items-center bg-slate-700 px-4">
        <View className="bg-white rounded-xl p-6 w-full max-w-md">
      <Text className="text-lg font-semibold mb-4 text-center">Edit First Name</Text>

      <TextInput
        value={userName}
        onChangeText={setUserName}
        placeholder="Enter your name"
        className="border border-gray-300 rounded-md px-4 py-2 mb-4"
      />

      <View className="flex-row justify-between">
        <TouchableOpacity
          className="bg-gray-200 px-4 py-2 rounded-lg"
          onPress={() => setModalVisible(false)}
        >
          <Text>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-blue-500 px-4 py-2 rounded-lg"
          onPress={updateUser}
        >
      <Text>{isUpdating ? "Saving..." : "Save"}</Text>   
        </TouchableOpacity>
      </View>
        </View>
      </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}
