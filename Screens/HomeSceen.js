
import { StyleSheet, Text, TextInput, View, Button, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={{flexDirection:'row',justifyContent:'space-between', alignContent:'center', backgroundColor:'green', width: '100%' ,padding: 16}}>

        <View>
        <Text style={{fontSize:20,}}>CarePoint Health</Text>
        <Text style={{fontWeight:20,fontSize:15}}>HOME</Text>
        </View>

      <View style={{flexDirection:'row',gap:10}}>
        <TouchableOpacity onPress={() => console.log('Notifications pressed')}>
          <Ionicons  name="notifications-outline" size={32} color="red"/>
        </TouchableOpacity>
        <View style={{backgroundColor:'red',height:40,width:40,borderRadius:30}}></View>
      </View>

      </View>


      <View style={{flexDirection:'row' ,gap:40}}>
        <View>
          <Text>HEALTH</Text>
          <Text>DASHBOARD</Text>
        </View>


        <View style={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'center',gap:3}}>
          <View style={{width:7,height:7,backgroundColor:'#5eba7b',borderRadius:30}}></View>
        <View>
          <Text>Wednesday ,Oct</Text>
          <Text>23</Text>
        </View>
        </View>

        <View style={{backgroundColor:'#dbdbdb',width:90, height:40,borderRadius:20 , display:'flex', alignItems:'center', flexDirection:'row', justifyContent:'center', gap:8}}>
          <View style={{width:10, height: 10, backgroundColor:'green', borderRadius: '100%'}}></View>
          <View>
          <Text style={{alignSelf:'center'}}>Active</Text>
          <Text style={{alignSelf:'center'}}>Care</Text>
          </View>
        </View>
      </View>


      <View style={{backgroundColor: 'yellow', width:'100%', display:'flex', justifyContent:'flex-end'}}>
        <Text style={{fontWeight:'bold',fontSize:30}}>Good morning,</Text>
        <Text style={{fontSize:30,fontWeight:'bold'}}>Sarah</Text>
      </View>


      <View style={{display:'flex', flexDirection:'row',alignItems:'center', backgroundColor:'red', width: '100%', borderRadius: 13, padding: 8, justifyContent:'space-evenly'}}>
        <View></View>

        <View style={{display:'flex', flexDirection:'row', alignItems:'center', gap: 4}}>
        <Text>All systems optimal</Text>
        <View style={{backgroundColor:'black',height:3,width:4,borderRadius:30, marginTop:6}}></View>
        <Text>Next dose: Metfo...</Text>
        </View>

        <TouchableOpacity style={{}}>
          <Text style={{color:'green'}}>Log Now</Text>
        </TouchableOpacity>
      </View>


        <View style={{flexDirection:'row',display:'flex', width:'100%'}} >
        <View  style={{flexDirection:'row',alignItems:'center',justifyContent:'space-evenly',borderColor:'green',padding:10,flex:1,paddingHorizontal:12, borderWidth:3 ,borderRadius:12,paddingVertical:10}} >
          <Ionicons  name="search-outline" size={25} color="red" style={{}}/>
          <TextInput  placeholder="search doctors test results and me... "style={{textAlign:'left',fontSize:15,flex:1}}></TextInput>
        </View>
      </View>










      <Button title="Go to details page" onPress={() => navigation.navigate('Detail')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    gap: 8,
    padding: 10,
  },
});
