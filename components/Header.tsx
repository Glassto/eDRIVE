import React from 'react';
import {View, Text, StyleSheet, Image} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';


const Header = () => {
    const insets = useSafeAreaInsets();
    const styles = createHomeStyle(insets)

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.logo}>eDRIVE  </Text>
            </View>
        </View>
    );
};

export default Header;

const createHomeStyle = (insets: any) => {
    let styles;
    return styles = StyleSheet.create({
        container: {
            minHeight: insets.top * 2.5,
            backgroundColor: '#fff',
            borderWidth: 2,
            borderColor: '#E2E8F0',
            marginHorizontal: 12,
            borderBottomEndRadius: 12,
            borderBottomStartRadius: 12,
            padding: 16,
        },
        headerContainer: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 12,
        },
        logo: {
            color: "#0284C7",
            fontWeight: "900",
            fontSize: 26,
        },
    })
}