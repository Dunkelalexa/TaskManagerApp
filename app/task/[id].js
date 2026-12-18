import { Link, Stack, router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTasks } from "../../context/TaskContext";

export default function TaskScreen() {
	const { id } = useLocalSearchParams();
	const { getTask, deleteTask } = useTasks();
	const task = getTask(id);

	if (!task) {
		return (
			<View style={styles.screen }>
				<Text>No tasks called {id}</Text>
				<Link href="/">Back Home</Link>
			</View>
		);
	}

	return (
		<View style={styles.screen} >
			<Stack.Screen options={{ title: task.title }} />
			
			

			<View style={styles.card}>
				<Text style={styles.title}>{task.title}</Text>
				<Text style={styles.description}>{task.description}</Text>
			</View>

			<View style={styles.card}>
				<Text style={styles.label}>Status</Text>
				<Text style={styles.value}>{task.completed ? "Completed" : "Pending"}</Text>
				<Text style={styles.label}>Due</Text>
				<Text style={styles.value}>{task.dueDate}</Text>
				<Text style={styles.label}>Priority</Text>
				<Text style={styles.value}>{task.priority}</Text>
			</View>

			<View style={styles.buttons}>
				<Pressable style={styles.buttonOutline} onPress={() => router.back()}>
					<Text style={styles.buttonOutlineText}>{"<-"} Back</Text>
				</Pressable>
				<Pressable style={styles.buttonSolid} onPress={() => router.push(`/task-form?id=${task.id}`)}>
					<Text style={styles.buttonSolidText}>Edit</Text>
				</Pressable>
			</View>

			<Pressable style={styles.buttonDelete} onPress={() => {
				deleteTask(task.id);
				router.back();
			}}>
				<Text style={styles.buttonDeleteText } > Delete Task</Text>

			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, padding: 16, gap: 12 },
	texts: { flex: 1, gap: 2 },
	card: {
		backgroundColor: "#F2F1EC", borderRadius: 16,
		borderWidth: 2, borderColor: "#2B2B2B",
		padding: 16, gap: 4,
	},
	title: { fontSize: 24, fontWeight: "bold", color: "#2B2B2B" },
	description: { fontSize: 15, color: "#5E5E5E" },
	label: { fontSize: 12, color: "#5E5E5E", marginTop: 8 },
	value: { fontSize: 16, fontWeight: "bold", color: "#2B2B2B" },
	buttons: { flexDirection: "row", gap: 12, marginTop: 20 },
	buttonOutline: {
		flex: 1, padding: 14, borderRadius: 14, alignItems: "center",
		borderWidth: 2, borderColor: "#2B2B2B", backgroundColor: "#F2F1EC",
	},
	buttonOutlineText: { fontSize: 15, fontWeight: "bold", color: "#2B2B2B" },
	buttonSolid: { flex: 1, padding: 14, borderRadius: 14, alignItems: "center", backgroundColor: "#5a5caf" },
	buttonSolidText: { fontSize: 15, fontWeight: "bold", color: "#ffdbe7" },
	buttonDelete: {
		padding: 14, borderRadius: 14, alignItems: "center",
		borderWidth: 2, borderColor: "#c94f6d", backgroundColor: "#F2F1EC",
	},
	buttonDeleteText: { fontSize: 15, fontWeight: "bold", color: "#c94f6d" }
});