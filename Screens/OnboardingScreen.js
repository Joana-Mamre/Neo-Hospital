
import {Image,ScrollView,StyleSheet,Text,TouchableOpacity,View} from 'react-native';
import Doctor from '../assets/Doctor 1.png';

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{flexGrow: 1}}>

        <View style={{height: 390, alignItems:'center', justifyContent:'flex-end', paddingTop: 30}}>
            <Image source={Doctor} style={{width: '90%', height: 340, }}
              
              
              resizeMode="contain"
            />
        </View>

        <View style={{flexGrow: 1, minHeight: 350,alignItems: 'center',paddingTop: 36,paddingBottom: 32,
    backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24,}}>

          <Text style={{fontSize: 30,  fontWeight: '700',color: '#171717',}}>More Comfortable Chat</Text>
  
          <Text style={{fontSize: 30,  fontWeight: '700',color: '#171717',}}>with the doctor</Text>

          <Text style={{color:'black',fontSize:15}}>
            Book an appointment with a doctor. Chat with your doctor and get
            a consultation.
          </Text>

          <View style={{maxWidth: 320, marginTop: 18, textAlign: 'center', color: '#777',lineHeight: 22,}}>

            <View style={{width:8, height:8,borderRadius:4,backgroundColor:'red',}} />
         
          </View>







          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.replace('Main')}
            style={styles.button}
          >
            <Text style={{color:"white" ,fontSize:18,fontWeight:'700'}}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3978F6',
  },

 
  button: {
    width: '100%',
    maxWidth: 320,
    height: 52,
    marginTop: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#3978F6',
  },
  
});
