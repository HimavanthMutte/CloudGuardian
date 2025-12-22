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
import { suggestBlockingRules } from '@/ai/flows/suggest-blocking-rules';
import type { AttackLog } from '@/lib/types';
import { Loader2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type SuggestBlockingRulesOutput = {
  suggestedRules: string[];
  justification: string;
};

export function SuggestRulesDialog({ attack }: { attack: AttackLog }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestBlockingRulesOutput | null>(null);
  const { toast } = useToast();

  const handleSuggestRules = async () => {
    setIsOpen(true);
    setIsLoading(true);
    setResult(null);
    try {
      const response = await suggestBlockingRules({
        attackType: attack.attackType,
        sourceIp: attack.sourceIp,
        targetWebsite: attack.targetWebsite,
        timestamp: attack.timestamp,
        severityLevel: attack.severity,
        attackDescription: attack.description,
      });
      setResult(response);
    } catch (error) {
      console.error('Failed to suggest blocking rules:', error);
       toast({
        title: "Error",
        description: "Failed to get AI suggestions. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Rule has been copied to your clipboard.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" onClick={handleSuggestRules}>
          Suggest Rules
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>AI-Suggested Blocking Rules</DialogTitle>
          <DialogDescription>
            Based on the {attack.attackType} attack from {attack.sourceIp}.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-6">
          {isLoading && (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-4">Generating suggestions...</p>
            </div>
          )}
          {result && (
            <div>
              <h3 className="font-semibold mb-2">Suggested Rules:</h3>
              <ul className="space-y-2">
                {result.suggestedRules.map((rule, index) => (
                  <li key={index} className="flex items-center justify-between p-3 rounded-md bg-muted/50 font-mono text-sm">
                    <code>{rule}</code>
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(rule)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
              <h3 className="font-semibold mt-6 mb-2">Justification:</h3>
              <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                {result.justification}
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
