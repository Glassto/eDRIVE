import { Tabs } from "expo-router";
import { Home, Book, CircleQuestionMark, ScrollText, User} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TabsLayout = () => {
    const insets = useSafeAreaInsets();

    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#0284c7",
            tabBarInactiveTintColor: "#94a3b8",
            tabBarStyle: {
                elevation: 0,
                height: 88,
                borderTopWidth: 2,
                borderColor: "#e2e8f0",
            },
            tabBarItemStyle: {
                paddingVertical: 8
            },
            tabBarLabelStyle: {
                fontWeight: "700",
            }
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Acasă',
                    tabBarIcon: ({ color }) => (
                        <Home size={24} color={color} strokeWidth={2}/>
                    )
                }} />
            <Tabs.Screen
                name="learn"
                options={{
                    title: 'Învață',
                    tabBarIcon: ({ color }) => (
                        <Book size={24} color={color} strokeWidth={2}/>
                    )
                }} />
            <Tabs.Screen
                name="practice"
                options={{
                    title: 'Practică',
                    tabBarIcon: ({ color }) => (
                        <CircleQuestionMark size={24} color={color} strokeWidth={2}/>
                    )
                }} />
            <Tabs.Screen
                name="exam"
                options={{
                    title: 'Examen',
                    tabBarIcon: ({ color }) => (
                        <ScrollText size={24} color={color} strokeWidth={2}/>
                    )
                }} />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profil',
                    tabBarIcon: ({ color }) => (
                        <User size={24} color={color} strokeWidth={2}/>
                    )
                }} />
        </Tabs>
    );
};

export default TabsLayout;