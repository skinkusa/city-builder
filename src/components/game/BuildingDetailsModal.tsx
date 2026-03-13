"use client";

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { BUILDING_DEFINITIONS } from '@/lib/game-data';
import type { PlacedBuilding, Resources } from '@/lib/game-types';
import WoodIcon from '../icons/WoodIcon';
import StoneIcon from '../icons/StoneIcon';
import BronzeIcon from '../icons/BronzeIcon';
import GoldIcon from '../icons/GoldIcon';
import { ArrowUp, Star } from 'lucide-react';

interface BuildingDetailsModalProps {
  buildingId: string | null;
  buildings: PlacedBuilding[];
  resources: Resources;
  onUpgrade: (buildingId: string) => void;
  onClose: () => void;
}

const resourceIcons: Record<keyof Resources, React.ElementType> = {
  wood: WoodIcon,
  stone: StoneIcon,
  bronze: BronzeIcon,
  gold: GoldIcon,
};

const BuildingDetailsModal: React.FC<BuildingDetailsModalProps> = ({
  buildingId,
  buildings,
  resources,
  onUpgrade,
  onClose,
}) => {
  const building = buildings.find(b => b.id === buildingId);
  if (!building) return null;

  const def = BUILDING_DEFINITIONS.find(d => d.id === building.typeId);
  if (!def) return null;

  const upgradeInfo = def.upgrades[building.level - 1];
  const isMaxLevel = building.level >= def.upgrades.length + 1;

  const canAfford = !isMaxLevel && Object.entries(upgradeInfo.cost).every(
    ([res, cost]) => resources[res as keyof Resources] >= cost
  );

  const getProductionText = (production: Partial<Resources> | undefined) => {
    if (!production || Object.keys(production).length === 0) return "None";
    return Object.entries(production).map(([res, val]) => `${val}/day ${res}`).join(', ');
  }

  const currentProd = def.upgrades[building.level-2]?.production ?? def.production;
  const nextProd = upgradeInfo?.production;

  return (
    <Dialog open={!!buildingId} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{def.name}</DialogTitle>
          <DialogDescription>{def.description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-center justify-center gap-2 text-lg font-bold text-primary">
            <Star className="h-5 w-5" />
            <span>Level {building.level}</span>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-muted-foreground">Current Production</h4>
            <p className="font-mono">{getProductionText(currentProd)}</p>
          </div>

          <Separator />

          {isMaxLevel ? (
            <div className="text-center text-accent font-semibold p-4 bg-secondary rounded-md">Max Level Reached</div>
          ) : (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Upgrade to Level {building.level + 1}</h4>
                {nextProd && (
                  <div className="flex items-center gap-2">
                    <ArrowUp className="h-4 w-4 text-green-500" />
                    <p className="font-mono">{getProductionText(nextProd)}</p>
                  </div>
                )}
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-2">Upgrade Cost</h4>
                <div className="flex gap-4">
                  {Object.entries(upgradeInfo.cost).map(([res, cost]) => {
                    if (cost === 0) return null;
                    const Icon = resourceIcons[res as keyof Resources];
                    const hasEnough = resources[res as keyof Resources] >= cost;
                    return (
                      <div key={res} className={`flex items-center gap-1.5 text-sm font-semibold ${hasEnough ? '' : 'text-destructive'}`}>
                        <Icon className="h-4 w-4" />
                        <span>{cost}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          {!isMaxLevel && (
            <Button type="button" onClick={() => onUpgrade(building.id)} disabled={!canAfford} className="w-full">
              <ArrowUp className="mr-2 h-4 w-4" /> Upgrade
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BuildingDetailsModal;
