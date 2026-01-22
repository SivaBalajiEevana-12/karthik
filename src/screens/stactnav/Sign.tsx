import { StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View,ScrollView, NativeSyntheticEvent, TextInputChangeEventData, TextComponent, Alert, Dimensions } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Feather';
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/AntDesign';
import axios from "axios";
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
const {width,height}=Dimensions.get('screen')
const SignUp = (props:any) => {
    const [username, setUsername] = useState('');
    const [usernamev, setUsernamev] = useState(false);
    const [email, setEmail] = useState('');
    const [emailv, setEmailv] = useState(false);
    const [mobile, setMobile] = useState('');
    const [mobilev, setMobilev] = useState(false);
    const [password, setPassword] = useState(''); 
    const [passwordv, setPasswordv] = useState(false); 
    const [cpassword, setCpassword] = useState(''); 
    // const [cpasswordv, setCpasswordv] = useState(false); 
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => { setShowPassword(!showPassword)}; 
    function handleSubmit()
    {
        const userData={
            name:username,
            email:email,
            mobile:mobile,
            password:password,
            

        };
        if(usernamev && emailv && passwordv&& mobilev && cpassword!='')
        {
            axios
            .post('http://192.168.1.104:3001/register',userData)
            .then(res=>{console.log(res.data)
             if(res.data.status=="ok")
             {
                Toast.show({
                    type:'success',
                    text1:"Successfull",
                    text2:'Registration completed',
                    visibilityTime:2000
                })
                AsyncStorage.setItem("token",res.data.data)
                console.log(res.data.data)
                props.navigation.navigate("in");
             }
             else{
                Alert.alert(JSON.stringify(res.data));
             }
            })
            .catch(e=>console.log(e))
        }
        else{
            // Alert.alert("Fill mandatory details");
            Toast.show({
                type:'error',
                text1:"Error",
                text2:'Fill mandatory details',
                visibilityTime:2000
            })
        }
    } 
    const handleN=(e: NativeSyntheticEvent<TextInputChangeEventData>)=>{
        const namevar=e.nativeEvent.text;
        setUsername(namevar)
        setUsernamev(false)
        if(namevar.length>1){
            setUsernamev(true)
        }
    }
    const handleM=(e: NativeSyntheticEvent<TextInputChangeEventData>)=>{
        const mobvar=e.nativeEvent.text;
        setMobile(mobvar)
        setMobilev(false)
        if(mobvar.length==10 && /^[6-9]\d{9}$/.test(mobvar)){
            setMobilev(true)
        }
    }
    const handleE=(e: NativeSyntheticEvent<TextInputChangeEventData>)=>{
        const emailvar=e.nativeEvent.text;
        setEmail(emailvar);
        setEmailv(false);
        if(/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{1,}$/.test(emailvar)){
            setEmail(emailvar);
            setEmailv(true);
        }
    }
    const handleP=(e: NativeSyntheticEvent<TextInputChangeEventData>)=>{
        const passwordvar=e.nativeEvent.text;
        setPassword(passwordvar)
        setPasswordv(false)
        if(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(passwordvar)){
            setPassword(passwordvar)
            setPasswordv(true)
        }

    }

    return (
        <ScrollView  keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
        <View style={{ backgroundColor: '#fff', height:height,paddingHorizontal:30 }}>
            <View style={{width:290,height:61,flexDirection:'column',alignContent:"flex-start",marginTop:80,}}>
            <Text style={styles.heading}>Sign Up</Text>
            <Text style={styles.descr}>Enter your credentials to contiue</Text>
            </View>
            <View style={styles.grp}>
            <Text style={styles.desc}>Username</Text>
            <TextInput
                placeholder='Enter your username'
                style={styles.df}
                value={username}
                onChange={e=>handleN(e)}
            />
            </View>
            {username.length< 1 ?null:usernamev ? null:
            (
               <Text style={{color:'red',fontSize:13,lineHeight:17}}>UserName should contain more than 1 character</Text>
            )
            }
            
            <View style={styles.grp}>
            <Text style={styles.desc}>Mobile  Number</Text>
            <TextInput
                placeholder='Enter your mobile number'
                style={styles.df}
                value={mobile}
                onChange={e=>handleM(e)}
            />
            </View>
            {mobile.length< 1 ?null:mobilev ? null:
            (
               <Text style={{color:'red',fontSize:13,lineHeight:17,}}>Mobile Number should start with digits like 6,7,8,9 and lenght exactly 10 </Text>
            )
            }
            
            <View style={styles.grp}>
            <Text style={styles.desc}>Email</Text>
            <View style={{
                flexDirection:'row',
                alignItems:'center',
                 width:340,
                 alignSelf:'flex-start'

            }}>
            <TextInput
                placeholder='Enter your email'
                style={styles.df}
                value={email}
                onChange={(e)=>(handleE(e))} />
                {email.length < 1 ? null:emailv ? (
                <Icon1 name='check' color='green'style={styles.icon} size={20}/>
                ):(
                <Icon2 name='close' color='red' size={20}/>
                )}
            </View>
            </View>
            {email.length < 1 ? null : emailv ? null :
            (
               <Text style={{color:'red',fontSize:13}}>Enter Valid email</Text>
            )
            }
            <View style={styles.grp}>
            <Text style={styles.desc}>Password</Text>
            <View style={{
                flexDirection:'row',
                alignItems:'center',
                 width:340,
                 alignSelf:'flex-start'

            }}>
                <TextInput
                    secureTextEntry={!showPassword}
                    value={password}
                    onChange={(e)=>(handleP(e))}
                    style={styles.df}
                    maxLength={12}
                    placeholder="Enter Password"
                />
                {password.length<1?null:<Icon
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={24}
                    color="#000"
                    style={styles.icon}
                    onPress={toggleShowPassword}
                />}
                
            </View>
            </View>
            {password.length < 1 ? null : passwordv ? null :
            (
               <Text style={{color:'red',fontSize:13}}>Password must contain Uppercase,Lowercase,Number and six or more characters</Text>
            )
            }
            <View style={styles.grp}>
            <Text style={styles.desc}> Confirm Password</Text>
            <View style={{
                flexDirection:'row',
                alignItems:'center',
                 width:340,
                 alignSelf:'flex-start'

            }}>
                <TextInput
                    secureTextEntry={!showPassword}
                    value={cpassword}
                    // onChange={(e)=>(handleP(e))}
                    onChangeText={setCpassword}
                    style={styles.df}
                    maxLength={12}
                    placeholder="Re-Enter Password "
                />
                {password.length<1?null:<Icon
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={24}
                    color="#000"
                    style={styles.icon}
                    onPress={toggleShowPassword}
                />}
                
            </View>
            </View>
            {cpassword.length < 1 ? null : password==cpassword ? null :
            (
               <Text style={{color:'red',fontSize:13}}> Password Mismatch</Text>
            )
            }
            <View  style={{width:379,marginTop:10,alignSelf:'flex-start'}}>
            <Text style={{ fontSize: 13, fontFamily: 'poppins', color: '#181725', }}>
                <Text>By  continuing  you  agree  to  our <Text style={{color:'#53B175'}}>Terms  of  Service</Text>  and <Text style={{color:'#53B175'}}>Privacy Policy</Text></Text>
            </Text>
            </View>
            <TouchableOpacity  onPress={handleSubmit} style={styles.btn} >
                <Text style={{ fontSize: 20, color: '#fff',fontFamily:'Poppins' }}>Signup</Text>
            </TouchableOpacity>
            <View style={{flexDirection:'row',marginTop:30,width:200,height:18,alignSelf:'center',justifyContent:'center'}}><Text style={{color:'#181725',fontFamily:'Roboto',fontSize:14}}>Already have an account?</Text><TouchableOpacity onPress={()=>props.navigation.replace('Lo')} style={{height:20,left:5}} ><Text style={{color:'#53B175'}}>Login</Text></TouchableOpacity></View>
        </View>
        </ScrollView>
    );
}
export default SignUp;
const styles = StyleSheet.create({
    heading: {
        fontSize:26,
        fontWeight:'600',
        lineHeight:29,
        height:31,
        width:95,
        color:'#181725',
        fontFamily:"poppins"
    },
    descr: {
        fontSize:16,
        fontWeight:'400',
        lineHeight:17,
        color:'#7C7C7C',
        marginTop:20,
        fontFamily:"poppins",
        height:17,
        width:290,
    },
    grp:{marginTop:15,alignSelf:'flex-start',height:78,width:364, borderBottomWidth:1, borderColor:"#B6B6B6",},
    desc: {
        fontSize:16,
        fontWeight:'400',
        color:'#7C7C7C',
        fontFamily:"poppins"
    },
    desc1: {
        fontSize: 16,
        fontWeight: '400',
        color: '#7C7C7C',
        marginHorizontal: 30,
        marginTop: 20,
        fontFamily: "poppins"
    },
    btn: {
        height: 57,
        fontWeight: 'bold',
        backgroundColor: '#53B175',
        alignItems: 'center',
        justifyContent:'center',
        marginTop: 35,
        borderRadius: 10,
        width:364,
        alignSelf:'center'
    },
    df: {
        fontWeight:"bold",
        fontSize:18,
        marginTop:10,
        fontFamily:"poppins",
        alignSelf:'flex-start',
        width:340
    },
    df1: {
        fontWeight: "bold",
        fontSize: 18,
        fontFamily: "poppins",
        width: 330,
        // marginHorizontal: 20,
        // marginTop: ,
        color:'#030303'
    },
    icon: {
        // paddingRight: 40
    }   
}
)
