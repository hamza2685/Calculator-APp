import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
  const [display, setDisplay] = useState("");

  const handlePress = (value) => {
    setDisplay(display + value);
  };

  const calculate = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  return (
    <View style={styles.container}>

      {/* Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display || "0"}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.row}>
        <CalcBtn label="7" onPress={() => handlePress("7")} />
        <CalcBtn label="8" onPress={() => handlePress("8")} />
        <CalcBtn label="9" onPress={() => handlePress("9")} />
        <CalcBtn label="÷" onPress={() => handlePress("/")} color="#ff9500" />
      </View>

      <View style={styles.row}>
        <CalcBtn label="4" onPress={() => handlePress("4")} />
        <CalcBtn label="5" onPress={() => handlePress("5")} />
        <CalcBtn label="6" onPress={() => handlePress("6")} />
        <CalcBtn label="×" onPress={() => handlePress("*")} color="#ff9500" />
      </View>

      <View style={styles.row}>
        <CalcBtn label="1" onPress={() => handlePress("1")} />
        <CalcBtn label="2" onPress={() => handlePress("2")} />
        <CalcBtn label="3" onPress={() => handlePress("3")} />
        <CalcBtn label="−" onPress={() => handlePress("-")} color="#ff9500" />
      </View>

      <View style={styles.row}>
        <CalcBtn label="0" onPress={() => handlePress("0")} wide />
        <CalcBtn label="." onPress={() => handlePress(".")} />
        <CalcBtn label="+" onPress={() => handlePress("+")} color="#ff9500" />
      </View>

      <View style={styles.row}>
        <CalcBtn label="Clear" onPress={clearDisplay} color="#ff3b30" wide />
        <CalcBtn label="=" onPress={calculate} color="#34c759" wide />
      </View>

    </View>
  );
}

// Reusable Button Component
const CalcBtn = ({ label, onPress, color = "#333", wide = false }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[styles.button, wide && { width: 160 }, { backgroundColor: color }]}
  >
    <Text style={styles.buttonText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-end",
    padding: 20,
  },
  displayContainer: {
    marginBottom: 20,
  },
  displayText: {
    color: "#fff",
    fontSize: 60,
    textAlign: "right",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 32,
    color: "#fff",
  },
});
