import AsyncStorage from "@react-native-async-storage/async-storage"
export const getUserId = async ():Promise<string | null> => {
    try {
        const userId = await AsyncStorage.getItem('userId');
        return userId;
    }
    catch {
        return null;
    }
}

export const isLoggedIn = async (): Promise<boolean> => {
    const id = await getUserId();
    return !!id;
  };

export const logout = async() => {
    await AsyncStorage.removeItem('userId')
}