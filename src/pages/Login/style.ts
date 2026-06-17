import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    pagina:{
        flex: 1,
        backgroundColor: '#000',
        paddingTop: 50
    }, 

    header:{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        paddingBottom: 20,
        paddingTop:20
    },

    logo:{
        height: 35,
        width:180
    },

    titulo:{
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 40
    },


    formInput:{
    paddingHorizontal: 24,
    },

    loginBotao:{
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 16
    },

    loginBotaoTexto:{
    color: '#666666',
    fontWeight: 'bold',
    fontSize: 14
    },

    subTexto:{
        flexDirection: 'row',
        justifyContent: 'center',
        paddingTop: 25,
        color: '#fff'

    },

        subTextoDecor:{
        color: '#F47521'
    }
})