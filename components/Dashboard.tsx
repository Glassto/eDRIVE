import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import Header from "@/components/Header";
import UserGreeting from "@/components/UserGreeting";
import {LinearGradient} from "expo-linear-gradient";
import {BookCheck, ChartColumnIncreasing, MessageCircleQuestionMark, TriangleAlert} from "lucide-react-native";

const Dashboard = () => {
    return (
        <View style={styles.dashboard}>
            <View style={styles.dashboardHeader}>
                <UserGreeting />
            </View>
            <View style={styles.dashboardInfo}>
                <View style={styles.progressContainer}>
                    <Text style={styles.dashboardInfoLabel}>PROGRES</Text>
                    <View style={styles.progressBarContainer}>
                        <View style={styles.progressBar}>
                            <LinearGradient
                                colors={["#34D399", "#059669"]}
                                start={{ x: 0, y: 0}}
                                end={{ x: 1, y: 1}}
                                style={[styles.progressFill, { width: `80%` }]}/>
                        </View>
                        <Text style={styles.progressLabel}>80% </Text>
                    </View>
                </View>
                <View style={styles.statsContainer}>
                    <Text style={styles.dashboardInfoLabel}>STATISTICI</Text>
                    <ScrollView
                        style={styles.statsCardsRow}
                        contentContainerStyle={{
                            flexDirection: 'row',
                            alignItems: 'flex-start',
                            gap: 12,
                        }}
                        showsHorizontalScrollIndicator={false}
                        horizontal >
                        <View style={styles.statsCard}>
                            <View style={styles.statsHeader}>
                                <ChartColumnIncreasing size={26} color="#0284C7" strokeWidth={2.5}/>
                                <Text style={[styles.statsLabel, { color: "#0284C7"}]}>68%  </Text>
                            </View>
                            <View>
                                <Text style={styles.statsInfo}>
                                    {'Progres  '}
                                    {'\n'}
                                    {'General  '}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.statsCard}>
                            <View style={styles.statsHeader}>
                                <MessageCircleQuestionMark size={26} color="#059669" strokeWidth={2.5}/>
                                <Text style={[styles.statsLabel, { color: "#059669"}]}>237  </Text>
                            </View>
                            <View>
                                <Text style={styles.statsInfo}>
                                    {'Întrebări  '}
                                    {'\n'}
                                    {'Rezolvate  '}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.statsCard}>
                            <View style={styles.statsHeader}>
                                <TriangleAlert size={26} color="#F59E0B" strokeWidth={2.5}/>
                                <Text style={[styles.statsLabel, { color: "#F59E0B"}]}>15  </Text>
                            </View>
                            <View>
                                <Text style={styles.statsInfo}>
                                    {'Puncte  '}
                                    {'\n'}
                                    {'Slabe  '}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.statsCard}>
                            <View style={styles.statsHeader}>
                                <BookCheck size={26} color="#A855F7" strokeWidth={2.5}/>
                                <Text style={[styles.statsLabel, { color: "#A855F7"}]}>4  </Text>
                            </View>
                            <View>
                                <Text style={styles.statsInfo}>
                                    {'Categorii  '}
                                    {'\n'}
                                    {'Terminate  '}
                                </Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </View>
    );
};

export default Dashboard;

const styles = StyleSheet.create({
    dashboard: {
        marginTop: 24,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#E2E8F0',
        marginHorizontal: 12,
        borderRadius: 12,
    },
    dashboardHeader: {
        backgroundColor: '#F1F5F9',
        padding: 16,
        borderTopStartRadius: 10,
        borderTopEndRadius: 10,
    },
    dashboardInfo: {
        borderTopWidth: 2,
        borderColor: "#E2E8F0",
        padding: 16,
    },
    dashboardInfoLabel: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    progressContainer: {
        marginTop: 10,
    },
    progressBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
    },
    progressBar: {
        flex: 1,
        backgroundColor: "#94A3B8",
        height: 16,
        marginVertical: 16,
        borderRadius: 60,
        overflow: 'hidden',
    },
    progressFill: {
        height: "100%",
        borderRadius: 60,
    },
    progressLabel: {
        fontSize: 16,
        color: "#059669"
    },
    statsContainer: {
        marginTop: 10,
    },
    statsCardsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    statsCard: {
        minWidth: 130,
        marginTop: 16,
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        borderRadius: 8,
        padding: 12,
        paddingRight: 36,
        gap: 40,
    },
    statsHeader: {
        gap: 12,
    },
    statsLabel: {
        fontSize: 28,
    },
    statsInfo: {
        fontSize: 18,
        color: "#94A3B8"
    }
})