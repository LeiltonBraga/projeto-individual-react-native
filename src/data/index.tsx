import { ImageSourcePropType } from "react-native";

export interface AnimeProps {
    id: string;
    imagem: ImageSourcePropType;
    nome: string;
    idioma: string;
}


export const Animes: AnimeProps[] = [
    {
        id:'1',
        imagem: require('../assets/frieren.png'),
        nome: 'Sousou no Frieren',
        idioma: 'Leg | Dub'
    },
    {
        id:'2',
        imagem: require('../assets/apotecaria.png'),
        nome: 'Diário de uma Apotecária ',
        idioma: 'Leg | Dub'
    },
    {
        id:'3',
        imagem: require('../assets/atelier.png'),
        nome: 'Witch Hat Atelier',
        idioma: 'Leg | Dub'
    },
    {
        id:'4',
        imagem: require('../assets/frontier.png'),
        nome: 'Shangri-La Frantier',
        idioma: 'Leg | Dub'
    },
    {
        id:'5',
        imagem: require('../assets/onepiece.png'),
        nome: 'One Piece',
        idioma: 'Leg | Dub'
    },
    {
        id:'6',
        imagem: require('../assets/overlord.png'),
        nome: 'Overlord',
        idioma: 'Leg | Dub'
    },
    {
        id:'7',
        imagem: require('../assets/jojo.png'),
        nome: "JoJo's Bizarre Adventure",
        idioma: 'Legendado'
    },
    {
        id:'8',
        imagem: require('../assets/lord.png'),
        nome: 'Lod of Mysteries',
        idioma: 'Leg | Dub'
    },
    {
        id:'9',
        imagem: require('../assets/clevatess.png'),
        nome: 'Clevatess',
        idioma: 'Leg | Dub'
    },
    {
        id:'10',
        imagem: require('../assets/magic.png'),
        nome: 'The Wrong Way to Use Healing Magic',
        idioma: 'Leg | Dub'
    },
    {
        id:'11',
        imagem: require('../assets/boruto.png'),
        nome: 'Boruto',
        idioma: 'Leg | Dub'
    }
]