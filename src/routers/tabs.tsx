import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home } from '../pages/Home';
import { ParametrosRotasTabs } from './navigation';
import  Icon  from '@expo/vector-icons/Ionicons';
import { View, Text } from 'react-native';
import { styles } from './style';


const Tabs = createBottomTabNavigator<ParametrosRotasTabs>();

export const TabsRouters = () => {
    return(
        <Tabs.Navigator 
        screenOptions={{
            headerShown: false,
            tabBarStyle:{
            backgroundColor: '#24252a',
            height:80,
            borderTopColor: 'transparent'
            }
        }}>
            <Tabs.Screen 
            name='TabsHome' 
            component={Home} 
            options={{
                title:'',
                tabBarIcon: ({focused}) => (
                    <View style={styles.cardTabs}>
                        <Icon name='home-outline' size={23} color= {focused ? '#F47521' : '#fff'} />
                        <Text style={[styles.textoTabs, {color: focused ? '#F47521' : '#fff'}]}>Início</Text>
                    </View>
                )
                }}/>

            <Tabs.Screen 
            name='TabsListas' 
            component={Home} 
            options={{
                title:'',
                tabBarIcon: ({focused}) => (
                    <View style={styles.cardTabs}>
                        <Icon name='bookmark-outline' size={23} color= {focused ? '#F47521' : '#fff'} />
                        <Text style={[styles.textoTabs, {color: focused ? '#F47521' : '#fff'}]}>Minhas Listas</Text>
                    </View>
                )
                }}/>

            <Tabs.Screen 
            name='TabsExplorar' 
            component={Home} 
            options={{
                title:'',
                tabBarIcon: ({focused}) => (
                    <View style={styles.cardTabs}>
                        <Icon name='grid-outline' size={23} color= {focused ? '#F47521' : '#fff'} />
                        <Text style={[styles.textoTabs, {color: focused ? '#F47521' : '#fff'}]}>Explorar</Text>
                    </View>
                )
                }}/>

            <Tabs.Screen 
            name='TabsSimulcats' 
            component={Home} 
            options={{
                title:'',
                tabBarIcon: ({focused}) => (
                    <View style={styles.cardTabs}>
                        <Icon name='sparkles-outline' size={23} color= {focused ? '#F47521' : '#fff'} />
                        <Text style={[styles.textoTabs, {color: focused ? '#F47521' : '#fff'}]}>Simulcats</Text>
                    </View>
                )
                }}/>

            <Tabs.Screen 
            name='TabsConta' 
            component={Home} 
            options={{
                title:'',
                tabBarIcon: ({focused}) => (
                    <View style={styles.cardTabs}>
                        <Icon name='person-circle-outline' size={23} color= {focused ? '#F47521' : '#fff'} />
                        <Text style={[styles.textoTabs, {color: focused ? '#F47521' : '#fff'}]}>Conta</Text>
                    </View>
                )
                }}/>

        </Tabs.Navigator>
    )
}

