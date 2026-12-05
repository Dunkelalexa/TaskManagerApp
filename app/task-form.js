import { Stack, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, Switch, Text, TextInput, View, StyleSheet } from "react-native";
import { getTask } from "../data/task";

export default function TaskFormScreen() {
    const { id } = useLocalSearchParams();
    const task = getTask(id);
    const isEdit = task !== undefined;

    const [completed, setCompleted] = useState(task ? task.completed : false);

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: isEdit ? "Edit Task" : "Add Task" }} />

            <Text style={styles.label}>Title</Text>
            <TextInput style={styles.input} placeholder="Task title" />

            <Text style={styles.label}>Description</Text>
            <TextInput style={styles.input} placeholder="Task description" />

            <Text style={styles.label}>Due date</Text>
            <TextInput style={styles.input} placeholder="e.g. Dec 20" />

            <Text style={styles.label}>Priority</Text>
            <TextInput style={styles.input} placeholder="High / Medium / Low" />

            <Text style={styles.label}>Completed</Text>
            <Switch style={styles.label} value={completed} onValueChange={setCompleted} />

            <View style={styles.buttons}>
                <Pressable style={styles.buttonOutline} onPress={() => router.back()}>
                    <Text style={styles.buttonOutlineText}>Cancel</Text>
                </Pressable>
                <Pressable style={styles.buttonSolid} onPress={() => router.back()}>
                    <Text style={styles.buttonSolidText}>{isEdit ? "Save Changes" : "Add Task"}</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, padding: 16, gap: 6 },
    label: { fontSize: 16, fontWeight: "bold", color: "#2B2B2B", marginTop: 8 },
    input: {
        backgroundColor: "#F2F1EC", borderRadius: 12,
        borderWidth: 2, borderColor: "#2B2B2B",
        padding: 12, fontSize: 15, color: "#2B2B2B"
    },
   
    buttons: { flexDirection: "row", gap: 12, marginTop: 20 },
    buttonOutline: {
        flex: 1, padding: 14, borderRadius: 14, alignItems: "center",
        borderWidth: 2, borderColor: "#2B2B2B", backgroundColor: "#F2F1EC",
    },
    buttonOutlineText: { fontSize: 15, fontWeight: "bold", color: "#2B2B2B" },
    buttonSolid: { flex: 1, padding: 14, borderRadius: 14, alignItems: "center", backgroundColor: "#5a5caf" },
    buttonSolidText: { fontSize: 15, fontWeight: "bold", color: "#ffdbe7" },
});