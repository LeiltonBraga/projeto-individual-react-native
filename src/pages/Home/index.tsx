import { View, Image, ScrollView, ImageBackground, Text, TouchableOpacity, FlatList } from "react-native"
import { styles } from "./style"
import  Icon  from '@expo/vector-icons/Ionicons';
import { MaterialIcons } from '@expo/vector-icons';
import { AnimeCard } from "../../components/cardAnimes";
import { Animes } from "../../data";

export const Home = () => {
    return(
        <ScrollView style={styles.container}>
            <View style={styles.pagina}>

                <ImageBackground 
                    source={require('../../assets/card.png')} 
                    style={styles.cardBackground} 
                    resizeMode="cover">
                      
                    <View style={styles.overlay}>
                        
                        <View style={styles.header}>
                            <Image source={require('../../assets/LogoCrunchyroll(1).png')} style={styles.logo} resizeMode="contain"/>
                            <View style={styles.iconsHeader}>
                                <MaterialIcons name='cast' size={25} color='white' style={styles.icons}/>
                                <Icon name='search-outline' size={25} color='white' style={styles.icons} />
                            </View>
                        </View>

                        <View style={styles.descriContainer}>
                            
                            <Image source={require('../../assets/nomeCard.png')} style={styles.nomecard} resizeMode='contain'/>

                            <View style={styles.tagsContainer}>
                                <View >
                                    <Image source={require('../../assets/classificacao14.png')} style={styles.classIdade} resizeMode='contain'/>
                                </View>
                                <Text style={styles.tagsText}> • Dub | Leg • Sports, Action, Drama, Thriller</Text>
                            </View>
                            <Text style={styles.sinopse}>
                               BLUE LOCK é um anime que junta a ação e competitividade do futebol. Após a derrota do Japão na Copa do Mundo de 2018, uma busca para encontr...
                            </Text>
                        </View>
                    </View>
                </ImageBackground>
              <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.btnPlay}>
                  <Icon name="play-outline" size={20} color="black" />
                  <Text style={styles.btnPlayText}>Começar A Assistir E1</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.btnSave}>
                  <Icon name="bookmark-outline" size={24} color="#F47521" />
                </TouchableOpacity>
              </View>
              <View style={styles.cardAnime}>
                <Text style={styles.tituloCards}>Animes em alta no Brasil</Text>
                <FlatList
                  data={Animes}
                  keyExtractor={(item) => item.id}
                  renderItem={({item}) =>
                  <AnimeCard data={item}/>}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 16 }}
                    />
              </View>
            </View>
        </ScrollView>
    )
}