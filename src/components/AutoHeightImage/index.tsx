import { Image, LayoutChangeEvent, Text, View } from 'react-native';
import React, { useState } from 'react';

import { AutoHeightImageProps } from './type';

export const AutoHeightImage = ({ uri, style }: AutoHeightImageProps) => {
  const [parentWidth, setParentWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [imageError, setImageError] = useState<boolean>(false);

  const handleLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setParentWidth(width);

    if (width) {
      Image.getSize(
        uri,
        (originalWidth, originalHeight) => {
          const calculatedHeight = (originalHeight / originalWidth) * width;
          setHeight(calculatedHeight);
        },
        () => {
          setImageError(true);
        },
      );
    }
  };

  if (imageError) {
    return (
      <View className="w-full h-48 bg-slate-200 rounded-sm items-center justify-center">
        <Text className="text-sm color-gray-500">Image unavailable</Text>
      </View>
    );
  }

  return (
    <View className="w-full" onLayout={handleLayout}>
      <Image
        source={{ uri }}
        style={[style, { width: parentWidth, height }]}
        resizeMode="contain"
        onError={() => setImageError(true)}
      />
    </View>
  );
};
