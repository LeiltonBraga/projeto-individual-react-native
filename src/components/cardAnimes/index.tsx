import { TouchableOpacity, Image, View, Text } from 'react-native';
import { AnimeProps } from '../../data'; 
import { styles } from "./style";

interface Props {
    data: AnimeProps;
}

export const AnimeCard = ({ data }: Props) => {
    return (
        <TouchableOpacity activeOpacity={0.8} style={styles.container}>
            <Image 
                source={data.imagem} 
                style={styles.capa}
                resizeMode="cover"
            />

            <View style={styles.infoContainer}>
                <Text style={styles.titulo} numberOfLines={1}>
                    {data.nome}
                </Text>
                <Text style={styles.idioma}>
                    {data.idioma}
                </Text>
            </View>

        </TouchableOpacity>
    );
}