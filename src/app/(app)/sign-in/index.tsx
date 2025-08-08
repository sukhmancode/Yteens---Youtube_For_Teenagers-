import { Link, useRouter } from 'expo-router';
import {
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SafeAreaView,
  SafeAreaProvider,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import  InputField  from '@/app/components/InputField';


export default function LoginScreen() {
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const signUpUser = async () => {
    setLoading(true);
    try {
      const res = await axios.post("https://api-yteens.onrender.com/user/login", {
        password:password,
        email: emailAddress,
      });

      const { user } = res.data;
      Alert.alert(`Welcome, ${user.name}`);
      router.replace('/');
    } catch (err) {
      console.log(err);
      Alert.alert("Sign Up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1" style={{paddingBottom:insets.bottom}}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 p-4">
          <View className="flex-1 justify-center">
            <View className="items-center">
          

              <Text className="text-3xl font-bold mb-2">Yteens</Text>
              <Text className="text-lg text-gray-600 text-center mb-4">Youtube for Teenagers!</Text>
            </View>

            <View className="bg-white rounded-2xl p-6 shadow-sm border-gray-100 mb-6">
              <Text className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Create an Account!
              </Text>

              <InputField
                label="Email"
                icon="mail-outline"
                value={emailAddress}
                onChangeText={setEmailAddress}
                placeholder="Enter your email"
                editable={!loading}
              />

              <InputField
                label="Password"
                icon="lock-closed-outline"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secure
                editable={!loading}
              />
              <Text className="text-xs mt-1 text-gray-500 mb-4">
                Passwords must be 8 characters or more.
              </Text>

              <TouchableOpacity
                className={`rounded-xl py-4 shadow-sm mb-4 ${
                  loading ? 'bg-gray-400' : 'bg-blue-600'
                }`}
                disabled={loading}
                activeOpacity={0.8}
                onPress={signUpUser}
              >
                <View className="flex flex-row items-center justify-center">
                  {loading ? (
                    <Ionicons name="refresh" size={20} color="white" />
                  ) : (
                    <Ionicons name="person-add-outline" size={20} color="white" />
                  )}
                  <Text className="text-white font-semibold text-lg ml-2">
                    {loading ? 'Signing Up...' : 'Create an Account'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <View className="flex-row justify-center gap-1">
              <Text className="text-gray-700">Already have an account?</Text>
              <Link href="/sign-in" className="text-blue-600 font-semibold">
                <Text>Sign In</Text>
              </Link>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
