import {StyleSheet, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import UserGreeting from "@/components/UserGreeting";
import Dashboard from "@/components/Dashboard";


export default function Index() {
  return (
    <View style={styles.homeContainer}>
        <Header />
        <Dashboard />

    </View>
  );
}

const styles = StyleSheet.create({
    homeContainer: {
        flex: 1,
        backgroundColor: "#F0F9FF"
    }
})
