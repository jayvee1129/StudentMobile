import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

export default function FormScreen({ navigation }) {
  const [formData, setFormData] = useState({
    student_id: "",
    full_name: "",
    course: "",
    year_level: "",
    date_registered: "",
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Student Registration</Text>

        <TextInput
          style={styles.input}
          placeholder="Student ID"
          onChangeText={(val) => setFormData({ ...formData, student_id: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          onChangeText={(val) => setFormData({ ...formData, full_name: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Course"
          onChangeText={(val) => setFormData({ ...formData, course: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Year Level"
          keyboardType="numeric"
          onChangeText={(val) => setFormData({ ...formData, year_level: val })}
        />
        <TextInput
          style={styles.input}
          placeholder="Date Registered (YYYY-MM-DD)"
          onChangeText={(val) =>
            setFormData({ ...formData, date_registered: val })
          }
        />

        <View style={styles.button}>
          <Button
            color="#ff0000ff"
            title="Submit"
            onPress={() => navigation.navigate("Confirmation", { formData })}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#ffffffff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    color: "#000000ff",
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    width: "60%",
    backgroundColor: "#cfcfcfff",
    height: 40,
    borderColor: "#ffffffff",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: "#000000ff",
  },
  button: {
    marginTop: 10,
    width: "30%",
    backgroundColor: "#ecececff",
    borderRadius: 5,
    overflow: "hidden",
  },
});
