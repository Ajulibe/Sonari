import React, { useEffect, useState } from 'react';

import { View } from 'react-native';

interface SonariNoiseProps {
  patternSize?: number;
  patternAlpha?: number;
  width?: number;
  height?: number;
  className?: string;
}

export function SonariNoise({
  patternSize = 4,
  patternAlpha = 0.15,
  width = 100,
  height = 100,
  className,
}: SonariNoiseProps) {
  const [noisePixels, setNoisePixels] = useState<{ x: number; y: number; opacity: number }[]>([]);

  useEffect(() => {
    const generateNoise = () => {
      const pixels: { x: number; y: number; opacity: number }[] = [];
      const pixelSize = patternSize;

      for (let y = 0; y < height; y += pixelSize) {
        for (let x = 0; x < width; x += pixelSize) {
          if (Math.random() > 0.5) {
            // Show more pixels for smoother grain effect
            pixels.push({
              x,
              y,
              opacity: Math.random() * patternAlpha,
            });
          }
        }
      }
      setNoisePixels(pixels);
    };

    generateNoise();
    const interval = setInterval(generateNoise, 200); // Slower updates to reduce performance impact
    return () => clearInterval(interval);
  }, [width, height, patternSize, patternAlpha]);

  return (
    <View
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        overflow: 'hidden',
      }}>
      {noisePixels.map((pixel, index) => (
        <View
          key={index}
          style={{
            position: 'absolute',
            left: pixel.x,
            top: pixel.y,
            width: patternSize,
            height: patternSize,
            backgroundColor: 'white',
            opacity: pixel.opacity,
          }}
        />
      ))}
    </View>
  );
}
