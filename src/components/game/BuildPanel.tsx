"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BUILDING_DEFINITIONS } from '@/lib/game-data';
import type { Resources } from '@/lib/game-types';
import WoodIcon from '../icons/WoodIcon';
import StoneIcon from '../icons/StoneIcon';
import BronzeIcon from '../icons/BronzeIcon';
import GoldIcon from '../icons/GoldIcon';
import BuildingIcon from './BuildingIcon';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface BuildPanelProps {
  resources: Resources;
  buildMode: string | null;
  onSetBuildMode: (typeId: string | null) => void;
}

const resourceIcons: Record<keyof Resources, React.ElementType> = {
  wood: WoodIcon,
  stone: StoneIcon,
  bronze: BronzeIcon,
  gold: GoldIcon,
};

const BuildPanel: React.FC<BuildPanelProps> = ({ resources, buildMode, onSetBuildMode }) => {
  return (
    <Card className="m-4">
      <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
        <AccordionItem value="item-1" className="border-none">
          <AccordionTrigger className="p-6 hover:no-underline [&[data-state=open]]:border-b">
            <h2 className="font-headline text-xl font-semibold tracking-tight">Construct</h2>
          </AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="h-96">
              <div className="p-4 space-y-4">
                {BUILDING_DEFINITIONS.map(def => {
                  const canAfford = Object.entries(def.cost).every(
                    ([res, cost]) => resources[res as keyof Resources] >= cost
                  );
                  const isSelected = buildMode === def.id;

                  return (
                    <div key={def.id}>
                      <Card className={cn("overflow-hidden transition-all", isSelected && "ring-2 ring-accent")}>
                        <CardHeader className="flex flex-row items-center gap-4 p-4">
                          <div className="p-3 bg-secondary rounded-lg">
                            <BuildingIcon typeId={def.id} className="h-8 w-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-lg">{def.name}</h3>
                            <p className="text-sm text-muted-foreground">{def.description}</p>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground mb-2">COST</p>
                              <div className="flex gap-4">
                                {Object.entries(def.cost).map(([res, cost]) => {
                                    if (cost === 0) return null;
                                    const Icon = resourceIcons[res as keyof Resources];
                                    return (
                                    <div key={res} className="flex items-center gap-1 text-sm">
                                        <Icon className="h-4 w-4 text-primary" />
                                        <span>{cost}</span>
                                    </div>
                                    );
                                })}
                              </div>
                            </div>
                            <Button
                              onClick={() => onSetBuildMode(isSelected ? null : def.id)}
                              disabled={!canAfford && !isSelected}
                              variant={isSelected ? "default" : "secondary"}
                              className="w-28"
                            >
                              {isSelected ? <CheckCircle2 className="mr-2 h-4 w-4" /> : null}
                              {isSelected ? 'Selected' : 'Select'}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
};

export default BuildPanel;
