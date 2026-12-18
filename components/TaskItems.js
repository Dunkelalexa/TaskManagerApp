import { Text, View, Pressable, StyleSheet } from "react-native";
import { useTasks } from "../context/TaskContext";

export default function TaskItems({ task, ...props }) {
    const { toggleTask } = useTasks();
    return (
        <Pressable {...props} style={[styles.row, { borderLeftColor: task.color }, task.completed && styles.rowDone]}>
            <Pressable onPress={() => toggleTask(task.id)}
                style={[styles.checkbox, task.completed && styles.checkboxDone]}>     
                {task.completed && <Text style={styles.check}>✓</Text>}                 
            </Pressable>
            <View style={styles.texts}>
                <Text style={[styles.title, task.completed && styles.titleDone]}>{task.title}</Text>
                <Text style={styles.description}>{task.description}</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row", alignItems: "center", gap: 16,
        padding: 16, marginBottom: 12,
        backgroundColor: "#F2F1EC", borderRadius: 12,
        borderWidth: 2, borderColor: "#2B2B2B",
        borderLeftWidth: 8
    },
    texts: { flex: 1, gap: 2 },
    checkbox: {                                              
        width: 24, height: 24, borderRadius: 6,
        borderWidth: 2, borderColor: "#5a5caf",
        alignItems: "center", justifyContent: "center",
    },
    checkboxDone: { backgroundColor: "#5a5caf" },            
    check: { color: "#F2F1EC", fontSize: 14, fontWeight: "bold" },   
    title: { fontSize: 17, fontWeight: "bold", color: "#2B2B2B" },
    description: { fontSize: 13, color: "#5E5E5E" },
    rowDone: { opacity: 0.6 },
    titleDone: { textDecorationLine: "line-through" },
});