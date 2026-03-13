import React from 'react';
import { Trees, Mountain, Gem } from 'lucide-react';
import type { ResourceNodeType } from '@/lib/game-types';

interface ResourceNodeIconProps extends React.SVGProps<SVGSVGElement> {
  type: ResourceNodeType;
}

const resourceNodeIcons: Record<ResourceNodeType, React.ElementType> = {
  tree: Trees,
  'stone-deposit': Mountain,
  'gold-deposit': Gem,
};

const ResourceNodeIcon: React.FC<ResourceNodeIconProps> = ({ type, ...props }) => {
  const Icon = resourceNodeIcons[type];
  if (!Icon) return null;
  return <Icon {...props} />;
};

export default ResourceNodeIcon;
