import { Link, Stack, router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import TaskItems from '../components/TaskItems';
import { useTasks } from "../context/TaskContext";


export default function HomeScreen() {
    const { tasks } = useTasks();
    const sortedTasks = [...tasks.filter((task) => !task.completed), ...tasks.filter((task) => task.completed)];
    return (
       
        <View style={styles.screen}>
            <FlatList
                data={sortedTasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Link href={`/task/${item.id}`} asChild >
                        <TaskItems task={item} />
                    </Link>
                )}
                contentContainerStyle={styles.list}
            />
            <Link href="/task-form" asChild>
                <Pressable style={styles.button}>
                    <Text style={styles.buttonText}>Add Task</Text>
                </Pressable>
            </Link>
        
        </View>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1 },
    list: { padding: 16, paddingBottom: 120 },                  
    button: {
        position: "absolute", right: 24, bottom: 60,
        paddingVertical: 14, paddingHorizontal: 24,             
        borderRadius: 12,
        backgroundColor: "#5a5caf",                             
        alignItems: "center", justifyContent: "center",
       
        
    },
    buttonText: { color: "#ffdbe7", fontSize: 16, fontWeight: "bold" },   
});