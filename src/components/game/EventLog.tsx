"use client";

import React, { useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface EventLogProps {
  events: { id: number; message: string }[];
}

const EventLog: React.FC<EventLogProps> = ({ events }) => {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = 0;
        }
    }
  }, [events]);

  return (
    <Card className="m-4 mt-0 flex-shrink-0 flex flex-col h-1/3">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Chronicles</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="p-0 flex-1">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 space-y-3">
            {events.map((event, index) => (
              <div key={event.id} className={`text-sm ${index === 0 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                <p>&ldquo;{event.message}&rdquo;</p>
              </div>
            ))}
            {events.length === 0 && <p className="text-sm text-muted-foreground italic">The chronicles await their first entry...</p>}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default EventLog;
