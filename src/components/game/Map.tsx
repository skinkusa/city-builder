"use client";

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import type { PlacedBuilding } from '@/lib/game-types';
import BuildingIcon from './BuildingIcon';

interface MapProps {
  width: number;
  height: number;
  buildings: PlacedBuilding[];
  buildMode: string | null;
  onCellClick: (x: number, y: number) => void;
}

const Map: React.FC<MapProps> = ({ width, height, buildings, buildMode, onCellClick }) => {
  const mapBg = PlaceHolderImages.find(img => img.id === 'fantasy-map-background');

  const gridCells = Array.from({ length: width * height }, (_, i) => {
    const x = i % width;
    const y = Math.floor(i / width);
    const building = buildings.find(b => b.x === x && b.y === y);

    return (
      <button
        key={`${x}-${y}`}
        onClick={() => onCellClick(x, y)}
        className={cn(
          "group relative aspect-square border border-white/5 flex items-center justify-center transition-colors duration-300",
          buildMode ? "hover:bg-accent/30 cursor-pointer" : "hover:bg-primary/20",
          building && "cursor-pointer"
        )}
        aria-label={`Map cell ${x}, ${y}`}
      >
        {building && (
          <div className="relative z-10 flex flex-col items-center">
            <BuildingIcon typeId={building.typeId} className="h-8 w-8 text-white drop-shadow-lg" />
            <span className="absolute -bottom-3 text-xs font-bold text-white bg-black/50 rounded-full px-1.5 py-0.5">
              {building.level}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>
    );
  });

  return (
    <div className="flex-1 relative overflow-auto flex items-center justify-center p-4">
      {mapBg && (
        <Image
          src={mapBg.imageUrl}
          alt={mapBg.description}
          data-ai-hint={mapBg.imageHint}
          fill
          className="object-cover z-0 opacity-40"
          priority
        />
      )}
      <div
        className="relative z-10 bg-black/20 border border-white/10 shadow-2xl"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${width}, minmax(0, 1fr))`,
          width: '95%',
          aspectRatio: `${width} / ${height}`,
        }}
      >
        {gridCells}
      </div>
    </div>
  );
};

export default Map;
