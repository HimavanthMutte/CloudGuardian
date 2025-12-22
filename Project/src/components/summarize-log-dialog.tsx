"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { summarizeAttackLog } from '@/ai/flows/summarize-attack-log';
import type { AttackLog } from '@/lib/types';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type SummarizeAttackLogOutput = {
  summary: string;
};

export function SummarizeLogDialog({ attacks }: { attacks: AttackLog[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SummarizeAttackLogOutput | null>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!attacks || attacks.length === 0) {
      toast({
        title: "No logs to summarize",
        description: "There are no attack logs to generate a summary from.",
      });
      return;
    }
    setIsOpen(true);
    setIsLoading(true);
    setResult(null);
    try {
      // Convert the logs to a string format for the AI flow
      const logsString = JSON.stringify(attacks, null, 2);
      const response = await summarizeAttackLog({
        attackLogs: logsString,
      });
      setResult(response);
    } catch (error) {
      console.error('Failed to summarize attack logs:', error);
       toast({
        title: "Error",
        description: "Failed to get AI summary. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleSummarize}>
          <Wand2 className="mr-2 h-4 w-4" />
          Summarize with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI-Generated Attack Summary</DialogTitle>
          <DialogDescription>
            An AI-powered summary of the latest attack logs to identify trends.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {isLoading && (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-4">Generating summary...</p>
            </div>
          )}
          {result && (
            <div>
              <h3 className="font-semibold mb-2">Summary of Key Trends:</h3>
              <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-md whitespace-pre-wrap">
                {result.summary}
              </p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
