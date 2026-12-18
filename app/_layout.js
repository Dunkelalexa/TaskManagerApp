import { Stack } from "expo-router";
import { TaskProvider } from "../context/TaskContext";

export default function RootLayout() {
	return (
<TaskProvider>
		<Stack screenOptions={{
			headerStyle: { backgroundColor: "#5a5caf" }, headerTintColor: "#ffdbe7", headerShadowVisible: false,
			contentStyle: { backgroundColor: "#ffdbe7" }, headerTitleStyle: { fontSize: 22, fontWeight: "bold" } }} >
		<Stack.Screen name="index" options={{title: "My Tasks" }} />
		<Stack.Screen name="task/[id]" options={{ title: "Task Information" }} />
		<Stack.Screen name="task-form" options={{ title: "Add Task" }} />
			</Stack>
</TaskProvider>
	)
}