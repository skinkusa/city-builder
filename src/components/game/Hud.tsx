"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import WoodIcon from '../icons/WoodIcon';
import StoneIcon from '../icons/StoneIcon';
import BronzeIcon from '../icons/BronzeIcon';
import GoldIcon from '../icons/GoldIcon';
import { Pause, Play, Calendar, Sun, Leaf, Snowflake, Zap, PanelRightClose, PanelRightOpen } from 'lucide-react';
import type { Resources, Season } from '@/lib/game-types';

interface HudProps {
  resources: Resources;
  day: number;
  season: Season;
  year: number;
  isPaused: boolean;
  onPauseToggle: () => void;
  isPanelOpen: boolean;
  onTogglePanel: () => void;
}

const resourceIcons: Record<keyof Resources, React.ElementType> = {
  wood: WoodIcon,
  stone: StoneIcon,
  bronze: BronzeIcon,
  gold: GoldIcon,
};

const seasonIcons: Record<Season, React.ElementType> = {
  Spring: Leaf,
  Summer: Sun,
  Autumn: Zap,
  Winter: Snowflake,
};

const ResourceItem: React.FC<{ icon: React.ElementType; value: number }> = ({ icon: Icon, value }) => (
  <div className="flex items-center gap-2 text-lg">
    <Icon className="h-5 w-5 text-primary" />
    <span className="font-semibold tabular-nums">{Math.floor(value)}</span>
  </div>
);

const Hud: React.FC<HudProps> = ({ resources, day, season, year, isPaused, onPauseToggle, isPanelOpen, onTogglePanel }) => {
  const SeasonIcon = seasonIcons[season];

  return (
    <Card className="rounded-none border-x-0 border-t-0">
      <CardContent className="flex items-center justify-between p-3">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-headline font-bold text-primary">Mythos Metropolis</h1>
          <Separator orientation="vertical" className="h-8" />
          <div className="flex items-center gap-4">
            {(Object.keys(resources) as (keyof Resources)[]).map(key => (
              <ResourceItem key={key} icon={resourceIcons[key]} value={resources[key]} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-3 text-lg">
             <SeasonIcon className="h-6 w-6 text-accent" />
             <span className="font-semibold">{season}</span>
             <Separator orientation="vertical" className="h-6 mx-1" />
             <Calendar className="h-6 w-6 text-accent" />
             <span className="font-semibold">Day {day}</span>
             <span className="text-muted-foreground">/ Year {year}</span>
           </div>
          <Button variant="outline" size="icon" onClick={onPauseToggle}>
            {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
          </Button>
          <Button variant="outline" size="icon" onClick={onTogglePanel}>
            {isPanelOpen ? <PanelRightClose className="h-5 w-5" /> : <PanelRightOpen className="h-5 w-5" />}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default Hud;
