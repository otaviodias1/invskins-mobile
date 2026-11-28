import axios from "axios";
import Constants from "expo-constants";
import { Platform } from "react-native";

const metroHost = Constants.expoConfig?.hostUri?.match(/^(\[[^\]]+\]|[^:]+)/)?.[0];
const localHost = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const apiHost = __DEV__ && Platform.OS !== "web" ? metroHost || localHost : localHost;
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || `http://${apiHost}:8080/api`;

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 5000,
});
