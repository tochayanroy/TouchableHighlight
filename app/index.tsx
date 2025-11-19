import React from 'react';
import { Image, StyleSheet, TouchableHighlight, View } from 'react-native';

export default function App() {

	const printData = () => {
		console.log("Button Pressed");
	}

	return (
		<View style={styles.container}>
			<TouchableHighlight style={styles.button} onPress={printData} underlayColor="blue">
				<Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png'}} style={{ width: 100, height: 100 }}/>
			</TouchableHighlight>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center'
	},
	button: {
		backgroundColor: 'red',
		paddingVertical: 12,
		paddingHorizontal: 25,
		borderRadius: 10
	},
	text: {
		color: '#fff',
		fontSize: 18,
		fontWeight: 'bold'
	}
});