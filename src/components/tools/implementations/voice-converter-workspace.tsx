"use client";
import { useState } from "react";
import { AIRewriteWorkspace } from "@/components/tools/ai-rewrite-workspace";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Direction = "toActive" | "toPassive";

export function VoiceConverterWorkspace() {
  const [direction, setDirection] = useState<Direction>("toActive");

  return (
    <AIRewriteWorkspace
      toolSlug="active-voice-converter"
      taskId="active-voice"
      placeholder={direction === "toActive" ? "Paste passive-voice text…" : "Paste active-voice text…"}
      guidance={
        <p>
          Choose Passive to active or Active to passive under the box. Sentences that are already in the chosen voice
          stay as they are.
        </p>
      }
      buildOptions={(protectedPhrases) => ({ direction, protectedPhrases })}
      settings={
        <div className="flex flex-col gap-2">
          <Tabs value={direction} onValueChange={(v) => setDirection(v as Direction)}>
            <TabsList>
              <TabsTrigger value="toActive">Passive to active</TabsTrigger>
              <TabsTrigger value="toPassive">Active to passive</TabsTrigger>
            </TabsList>
          </Tabs>
          <p className="text-sm text-muted-foreground">
            {direction === "toActive"
              ? "Passive sentences are rewritten so the actor comes first. Passive wording that is clearly intentional is left alone."
              : "Active sentences are rewritten so the object comes first. Sentences with no object, such as \"She laughed.\", cannot be made passive and stay as they are."}
          </p>
        </div>
      }
    />
  );
}
