import { ImageSourcePropType, StyleSheet, View } from "react-native";
import { Image } from "expo-image";

type Props = {
    imgSource: ImageSourcePropType;
};

export function ImageViewer({ imgSource }: Props) {
    return (
      <View  >
            <Image source={imgSource} style={styles.image} contentFit="cover" />
      </View>
    );
}

const styles = StyleSheet.create({
    image: {
        width: "100%",
        height: 240,
        borderRadius: 18,
    },
    container:{
        flex: 1,
       
    }
}); 