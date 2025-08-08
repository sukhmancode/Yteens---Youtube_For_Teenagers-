import { View, Text,TouchableOpacity, Button, Platform } from 'react-native';
import { Alert } from 'react-native'; // Import separately
import React, { useEffect, useState } from 'react'
import { SafeAreaView,useSafeAreaInsets } from 'react-native-safe-area-context'
import * as ImagePicker from 'expo-image-picker';
import InputField from '@/app/components/InputField';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useVideoPlayer, VideoView } from 'expo-video';

import AsyncStorage from '@react-native-async-storage/async-storage';
const Upload = () => {
  const insets = useSafeAreaInsets();
  const [channelName,setChannelName] = useState("");
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [tags,setTags] = useState("");
  const [loading,setLoading] = useState(false)
  const [video,setVideo] = useState(null);
  const [checkChannel,setCheckChannel] = useState<Boolean>(false);
 
  const PickVideo = async() => {
    const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if(status !== "granted") {
      Alert.alert('Permission Denied', 'Camera roll permission is required!');
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      allowsEditing:false,
      quality:1
    })
    if(!result.canceled && result.assets.length > 0) {
      setVideo(result.assets[0]);
    }
  }
  useEffect(() => {
    const checkChannelId = async() => {
      const channelId = await AsyncStorage.getItem("channelId");
      if(channelId) {
        setCheckChannel(true);
        console.log(channelId);
      }else {
        console.log("no id");
        }
    }
    checkChannelId();
  },[])


  const createChannel  = async () => {
    if(!channelName.trim()) {
      Alert.alert("Error", "Channel name cannot be empty.");
      return;
    }
    setLoading(true);
    try {
      const userId = await AsyncStorage.getItem("userId");
      console.log(userId,"user id called");
      
      const response = await axios.post("https://api-yteens.onrender.com/channel/create",{
      name:channelName,
      userId
      });

      if(response.status === 201) {
      Alert.alert("Channel created successfully");
      setChannelName("");
      console.log(response.data);
      AsyncStorage.setItem("channelId",response.data.channel._id);
      }
      

      else {
        Alert.alert("Error", "Unexpected response from server.");
      }
    }
    catch(error) {
      if(error.response?.status === 409 &&  error.response?.data?.msg === "User already has a channel") {
          Alert.alert("Notice","You already have an channel");
          setChannelName("");
      }
      console.error("Channel creation error:", error);
      Alert.alert("Error", error.message || "Failed to create channel.");
    }
    finally{ 
      setLoading(false)
    }
  }
  const VideoUploadInterface = () => {
    const player = useVideoPlayer(video?.uri || undefined, (player) => {
      if (video?.uri) {
        player.loop = false;
        player.pause(); // Start paused
      }
    });


    const handleUploadVideo = async () => {
      const channelId = await AsyncStorage.getItem("channelId")
      if (!video || !title || !description || !tags || !channelId) {
        alert("Please fill in all fields and select a video.");
        return;
      }
    
      setLoading(true);
    
      try {
        const tagArray = tags
          .split(',')
          .map(tag => tag.trim())
          .filter(tag => tag.length > 0);
    
        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("tags", JSON.stringify(tagArray)); // Send as JSON string
        formData.append("channelId", channelId);
        
        if(!video.uri) {
          return;
        }
        formData.append("video", {
          uri: video.uri,
          type: "video/mp4",
          name: "upload.mp4"
        } as any);
    
        await axios.post("https://api-yteens.onrender.com/video/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
    
        alert("Video uploaded successfully!");
      } catch (err) {
        console.error("Upload error:", err);
        alert("Failed to upload video.");
      } finally {
        setLoading(false);
      }
    };
    
    return (
      <View>
         <Text className='text-3xl'>Upload your video</Text>
         <Button onPress={PickVideo} title='Pick a video' disabled={loading}
         color={"#fc022c"}/>
         {video && (
          <View style={{marginTop:20}}>

            {Platform.OS !== 'web' && (
            <VideoView
              player={player}
              style={{ width: '100%', height: 200, marginTop: 10 }}
              allowsFullscreen
              allowsPictureInPicture
            />
          )}
          </View>
         )}
         <InputField 
          label="title"
          placeholder='please enter title for the video'
          value={title}
          onChangeText={setTitle}
          icon={'add-circle'}
          editable={!loading}
          />
          <InputField 
          label="description"
          placeholder='please enter Channel description'
          value={description}
          onChangeText={setDescription}
          icon={'add-circle'}
          editable={!loading}
          />
          <InputField 
          label="Tags"
          placeholder="Enter tags separated by commas"
          value={tags}
          onChangeText={setTags}
          icon={'pricetags'}
          editable={!loading}
        />
      <TouchableOpacity
      onPress={handleUploadVideo}
        className={`rounded-xl w-full py-4 shadow-sm mb-4 ${
          loading ? 'bg-gray-400' : 'bg-[#fc022c]'
        }`}
        disabled={loading}
        activeOpacity={0.8}
      >
        <View className="flex flex-row items-center justify-center">
          {loading ? (
            <Ionicons name="refresh" size={20} color="white" />
          ) : (
            <Ionicons name="person-add-outline" size={20} color="white" />
          )}
          <Text className="text-white font-semibold text-lg ml-2">
            {loading ? 'Uploading...' : 'Upload Video'}
          </Text>
        </View>
       </TouchableOpacity>
      </View>
    )
  }

  const UploadChannelInterface = () => {
    return (
      <View className='flex-1 items-center px-4'>
      <Text className='text-3xl'>Create Your Channel</Text>
      <Text className='text-xl text-center font-light'>Set up your channel name.</Text>

      <View className='w-full mt-5'>
        <InputField 
        label="Channel Name"
        placeholder='please enter Channel name'
        value={channelName}
        onChangeText={setChannelName}
        icon={'add-circle'}
        editable={!loading}
        />
      </View>
      <TouchableOpacity
      onPress={createChannel}
        className={`rounded-xl w-full py-4 shadow-sm mb-4 ${
          loading ? 'bg-gray-400' : 'bg-[#fc022c]'
        }`}
        disabled={loading}
        activeOpacity={0.8}
      >
        <View className="flex flex-row items-center justify-center">
          {loading ? (
            <Ionicons name="refresh" size={20} color="white" />
          ) : (
            <Ionicons name="person-add-outline" size={20} color="white" />
          )}
          <Text className="text-white font-semibold text-lg ml-2">
            {loading ? 'Creating...' : 'Create an Account'}
          </Text>
        </View>
       </TouchableOpacity>
    </View>
    )

  }
  return (
    <SafeAreaView style={{paddingTop:insets.top,paddingBottom:insets.bottom,flex:1,paddingLeft:insets.left,paddingRight:insets.right}} >
      <View className='p-4'>
       { checkChannel ? <VideoUploadInterface /> : <UploadChannelInterface /> }
      </View>
    </SafeAreaView>
  )
}

export default Upload