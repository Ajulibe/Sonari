import { memo, useMemo } from 'react';

import type { SVGProps } from 'react';
import { cssInterop } from 'nativewind';
import { icons } from 'lucide-react-native';

type IconName = keyof typeof icons;

interface IconProps extends React.ComponentProps<any> {
  name: IconName;
  className?: string;
}

const SonariIcon: React.FC<IconProps> = memo(({ name, className, ...rest }) => {
  const CustomIcon = useMemo(() => {
    // Defensive: icons[name] may be undefined if name is not a valid key
    const Icon = (icons as Record<string, React.ComponentType<any>>)[name];
    if (!Icon) {
      // fallback to a default icon or throw error
      // You can import a default icon from lucide-react-native, e.g. 'Circle'
      const { Circle } = icons;
      return cssInterop(Circle, {
        className: {
          target: 'style',
          nativeStyleToProp: {
            color: true,
            width: true,
            height: true,
          },
        },
      });
    }
    // Set displayName only if not already set
    if (!Icon.displayName) Icon.displayName = name;

    return cssInterop(Icon, {
      className: {
        target: 'style',
        nativeStyleToProp: {
          color: true,
          width: true,
          height: true,
        },
      },
    });
  }, [name]);

  return <CustomIcon className={className} {...rest} />;
});

export default SonariIcon;
