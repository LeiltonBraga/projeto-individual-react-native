import { useState } from "react"
import { View, Text, TextInput, StyleSheet } from "react-native"
import { styles } from "./style";

    interface InputProps {
        label: string;
        isPassword?: boolean;
    }

 export const Input = ({label, isPassword}: InputProps) => {

    const [isFocused, setIsFocused] = useState (false);

    return(
    <View style={styles.container}>
        <Text style={styles.label}>
            {label}
        </Text>
        <TextInput 
        style={[styles.input, isFocused && styles.inputActive]}
        onFocus={() => setIsFocused (true)}
        onBlur={() => setIsFocused (false)}
        secureTextEntry={isPassword} />
    </View>);
};





