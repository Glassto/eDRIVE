import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import {Ionicons} from "@expo/vector-icons";

const UserGreeting = () => {
    return (
        <View style={styles.header}>
            <View style={styles.greetingContainer}>
                <Text style={styles.greetingDay}>BUNĂ DIMINEAȚA,   </Text>
                <Text style={styles.greetingName}>BENIAMIN   </Text>
            </View>
            <View style={styles.userInfo}>
                <View style={styles.streaks}>
                    <Ionicons name="flash" size={14} color="#059669" />
                    <Text style={styles.streaksLabel}>2 zile </Text>
                </View>
                <View>
                    <Image style={styles.userImage} source={require('@/assets/images/icon.png')} />
                </View>
            </View>
        </View>
    );
};

export default UserGreeting;

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    greetingContainer: {
        // gap: 4,
    },
    greetingDay: {
        fontSize: 12,
        color: "#94A3B8"
    },
    greetingName: {
        fontSize: 22,
        fontWeight: 900,
        color: "#0284C7"
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    streaks: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 3,
        paddingHorizontal: 10,
        backgroundColor: "#A7F3D0",
        borderWidth: 1,
        borderColor: '#34d399',
        borderRadius: 60,
    },
    streaksLabel: {
        color: "#059669",
        fontSize: 12,
        marginBottom: 1,
    },
    userImage: {
        height: 42,
        width: 42,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 40,
    }
})