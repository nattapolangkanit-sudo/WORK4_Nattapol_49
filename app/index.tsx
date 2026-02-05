import AsyncStorsge from '@react-native-async-storage/async-storage';
import { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet} from "react-native";
import {useFonts} from "expo-font"

export default function Home(){
    const [text, setText] = useState("")
    const [fruit, setFruit] = useState("")
    const [fontsLoaded] = useFonts("Inter")

    // สั่งให้โหลดคำตอบเปิดแอป
    useEffect(() => {
        loadFruit()
    }, [])

    // ฟังก์ซันบันทึก
    async function saveFruit(){
        await AsyncStorsge.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    //ฟังก์ซันโหลดค่า
    async function loadFruit(){
        const data = await AsyncStorsge.getItem("fruit")
        if(data != null){
            setFruit(data!.toString())
        }
    }

    // ฟังก์ซันลบ
    async function removeFruit() {
        await AsyncStorsge.removeItem("fruit")
        setFruit("")
    }

    return(
        <View style={myStyles.container}>
            {/* แสดงสิ่งที่บันทึก */}
            <Text style={{fontSize:20,fontFamily:"Inter"}} >Fruit : {fruit} </Text>

            {/*รับข้อความ */}
            <TextInput style={myStyles.input} value={text} onChangeText={setText} />

            {/* ปุ่มบันทึก */}
            <TouchableOpacity onPress={saveFruit} style={myStyles.Save}>
                <Text style={{fontSize:20,color:"#66BB6A",fontWeight:"600"}} >บันทึก</Text>
            </TouchableOpacity>

            {/* ปุ่มลบ */}
            <TouchableOpacity onPress={removeFruit} style={myStyles.delete}>
                <Text style={{fontSize:20,color:"red",fontWeight:"600"}} >ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:5,
        borderRadius:10,
        padding:10,
        marginBottom:10,
        justifyContent:"center",
        alignItems:"center",
        width:"80%",
        borderColor:"blue"
    },
    Save:{
        borderWidth:3,
        backgroundColor:"#E8F5E9",
        color:"#66BB6A",
        padding:10,
        marginTop:10,
        marginBottom:10,
        borderRadius:50,
        borderColor:"#66BB6A"
    },
    delete:{
        borderWidth:3,
        backgroundColor:"#FFEBEE",
        color:"# EF5350",
        padding:10,
        marginTop:10,
        marginBottom:10,
        borderRadius:50,
        borderColor:"#EF5350"
    },
    Fruit:{
        borderWidth:3,
        borderColor:"skyblue",
        fontSize:18,
        color:"black",
        fontWeight:"600",
        borderRadius:50,
    }
})
