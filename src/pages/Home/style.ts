import { StyleSheet, Dimensions } from "react-native";

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container:{
        backgroundColor: '#000',
    },
    pagina:{
        flex: 1,
    },
    cardBackground:{
        width: '100%',
        height: height * 0.60, 
    },
    overlay: {
        flex: 1,
        justifyContent: 'space-between',
        backgroundColor: 'rgba(0,0,0,0.2)'
    },
    header:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 50, 
    },
    logo:{
        height: 30,
        width: 35
    },
    iconsHeader:{
        flexDirection: 'row',
    },
    icons:{
        paddingHorizontal: 10
    },
    
    descriContainer: {
        paddingHorizontal: 16,
        paddingBottom: 20,
        paddingTop: 40,
      
    },
    nomecard: {
        height: 80,  
        width: 180, 
       
    },
    tagsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    classIdade: {
        width: 15,
        height:15,
        borderRadius: 1,
    },
    
    ageText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10,
    },
    tagsText: {
        color: '#ccc',
        fontSize: 12,
    },
    sinopse: {
        color: 'white',
        fontSize: 13,
    },
    buttonsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    btnPlay: {
        flex: 1,
        backgroundColor: '#F47521',
        flexDirection: 'row',
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 2,
        marginRight: 10,
    },
    btnPlayText: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 15,
        marginLeft: 5,
    },
    btnSave: {
        height: 45,
        width: 45,
        borderWidth: 2,
        borderColor: '#F47521',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 2,
    },
    cardAnime:{
        marginTop: 10,
        marginBottom: 40
    },
    tituloCards:{
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        paddingHorizontal: 16,
        marginBottom: 12,
    }

})