import { View, Text, TouchableOpacity, TextInput, Image } from 'react-native';
import { useState } from 'react';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
import gosServIcon from '../assets/gos_serv.png';


let Auth = () => {

	let [userMode, setUserMode] = useState('schoolar');

	return (

		<View style={{
			backgroundColor:'#000',
			flex:1,
			paddingTop:60,
		}}>
			

			<View style={{
				flexDirection:'row',
				justifyContent:'space-between',
				margin:15,
			}}>

				<Text style={{
					color:'#fff',
					fontWeight: 'bold',
					fontSize:22,
				}}>
					АРТЕФАКТ
				</Text>

				<TouchableOpacity
					style={{
						backgroundColor:userMode == 'schoolar' ? '#0D3D8F' : '#afafaf' ,
						justifyContent:'center',
						alignItems:'center',
						padding:10,
						borderRadius:8,
					}}
					onPress={() => router.push('/pc')}
				>

					<Text style={{
						color:'#CCFF00',
						fontSize:12,
					}}>
						ПК
					</Text>

				</TouchableOpacity>

			</View>


			<View
				style={{
					margin:15,
				}}
			>
				
				<Text 
					style={{
						color:'#CCFF00',
						fontSize:10,
					}}
				>
					// НАВИГАТОР В ТВОРЧЕСКИЙ ВУЗ
				</Text>

				<Text
					style={{
						color:'#fff',
						fontSize:38,
						fontWeight:'bold',
					}}
				>
					ТВОЙ
					ПРОДЮСЕР 
					ПОСТУПЛЕНИЯ
				</Text>

				<Text style={{
					color:'#A1A1AA',
					fontSize:14,
				}}>
					От первого «хочу» — до твоего имени
					в приказе о зачислении.
				</Text>


			</View>

			<View 
				style={{
					margin:15,
					gap:15,
				}}
			>

				<Text style={{
					color:'#A1A1AA',
					fontSize:10,
				}}>
					КАК ТЕБЯ ЗОВУТ
				</Text>

				<TextInput 
					placeholder="Имя"
					style={{
						backgroundColor:'#1E1E24',
						padding:12,
						fontSize:15,
						borderRadius:8,
					}}
					placeholderTextColor="#afafaf"
				/>

				<View style={{
					backgroundColor:'#1E1E24',
					flexDirection:'row',
					padding:5,
					borderRadius:8,
				}}>

					<TouchableOpacity
						style={{
							backgroundColor:userMode == 'schoolar' ? '#0D3D8F' : '#1E1E24' ,
							justifyContent:'center',
							alignItems:'center',
							flex:1,
							padding:10,
							borderRadius:8,
						}}
						onPress={()=>{setUserMode('schoolar')}}
					>
						<Text style={{color:'#fff'}}>Школьник</Text>
					</TouchableOpacity>


					<TouchableOpacity
						style={{
							backgroundColor:userMode == 'student' ? '#0D3D8F' : '#1E1E24',
							justifyContent:'center',
							alignItems:'center',
							flex:1,
							borderRadius:8,
						}}
						onPress={()=>{setUserMode('student')}}
					>
						<Text 
							style={{
								color:'#fff'
							}}>
						Cтудент СПО
					</Text>
					</TouchableOpacity>

				</View>

				<TextInput
					placeholder="Город / Регион"
					style={{
						backgroundColor:'#1E1E24',
						padding:12,
						fontSize:15,
						borderRadius:8,
					}}
					placeholderTextColor="#afafaf"
				/>

				<View style={{
					flexDirection:'row',
					gap:15,
				}}>
				    <Checkbox
				        value={true}
				    />
	      			<Text style={{
	      				color:'#fff',
	      				fontSize:12,
	      			}}>
	      				Согласие на обработку персональных данных
	      			</Text>
    			</View>

			</View>

			<View style={{
				margin:15,
				gap:15,
			}}>
				
				<TouchableOpacity 
					style={{
						backgroundColor:'#fff',
						padding:15,
						justifyContent:'center',
						alignItems:'center',
						flexDirection:'row',
						borderRadius:8,
						gap:5,
					}}
				>
					<Text 
						style={{fontWeight:'bold'}}
					>
						ВОЙТИ ЧЕРЕЗ
					</Text>
					<Image
						 source={gosServIcon}
						style={{
							top:2,
						}}
					/>

				</TouchableOpacity>
				
				<TouchableOpacity
					style={{
						backgroundColor:'#fff',
						padding:15,
						justifyContent:'center',
						alignItems:'center',
						borderRadius:8,
					}}
					onPress={() => router.push('/quiz')}
				>
					<Text style={{
						fontWeight:'bold',
					}}>
						НАЧАТЬ ПУТЬ  ↗
					</Text>
				</TouchableOpacity>

			</View>



		</View>

	);

}

export default Auth;
