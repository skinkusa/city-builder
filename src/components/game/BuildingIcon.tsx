import React from 'react';
import WoodcutterIcon from '../icons/WoodcutterIcon';
import QuarryIcon from '../icons/QuarryIcon';
import HouseIcon from '../icons/HouseIcon';
import MineIcon from '../icons/MineIcon';
import CastleIcon from '../icons/CastleIcon';

interface BuildingIconProps extends React.SVGProps<SVGSVGElement> {
  typeId: string;
}

const buildingIcons: Record<string, React.ElementType> = {
  castle: CastleIcon,
  woodcutter: WoodcutterIcon,
  quarry: QuarryIcon,
  house: HouseIcon,
  'bronze-mine': MineIcon,
  'gold-mine': MineIcon,
};

const BuildingIcon: React.FC<BuildingIconProps> = ({ typeId, ...props }) => {
  const Icon = buildingIcons[typeId];
  if (!Icon) return null;
  return <Icon {...props} />;
};

export default BuildingIcon;
