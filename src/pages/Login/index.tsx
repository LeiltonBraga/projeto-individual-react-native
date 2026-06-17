import { Image, SafeAreaView, Text, TouchableOpacity, View } from "react-native"
import { Input } from "../../components/input"
import { styles } from "./style"
import { useNavigation } from "@react-navigation/native"


export const Login = () => {

    const navegando = useNavigation();

    return(
        <View style={styles.pagina}>
            <View style={styles.header}>
                <TouchableOpacity>
                    
                </TouchableOpacity>
                <Image source={require('../../assets/LogoCrunchyroll.png')} style={styles.logo} resizeMode="contain"/>
            </View>
                <View style={styles.formInput}>
                <Text style={styles.titulo}>Login</Text> 
                <Input label="Endereço de E-mail"/>
                <Input label="Senha" isPassword={true}/>
                <TouchableOpacity style={styles.loginBotao} onPress={() => navegando.navigate('StackHome')}>
                    <Text style={styles.loginBotaoTexto}>LOGIN</Text>
                </TouchableOpacity>
                <View style={styles.subTexto}>
                    <Text style={styles.subTextoDecor}>ESQUECEU A SENHA?</Text>
                    <Text style= {{color:'#fff'}}>  |  </Text>
                    <Text style={styles.subTextoDecor}>CRIAR CONTA</Text>
                </View>
            </View>
        </View>

    )
}