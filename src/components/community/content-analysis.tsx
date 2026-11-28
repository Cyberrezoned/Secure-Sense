'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeContent, type AnalysisResult } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle, XCircle, Tag, FileText, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
         <>
          <Sparkles className="mr-2 h-4 w-4" />
          Analyze Content
        </>
      )}
    </Button>
  );
}

export function ContentAnalysis() {
  const [state, formAction] = useActionState(analyzeContent, {} as any);

  return (
    <Card className="bg-secondary border-border/50">
      <CardHeader>
        <CardTitle className="text-lg font-headline">Submit an Article for AI Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Textarea
            name="content"
            placeholder="Paste your security article text here (min. 50 characters)..."
            rows={8}
            aria-label="Article text to analyse"
            maxLength={20000}
            className="bg-background"
          />
          <SubmitButton />
        </form>

        {state.error && (
          <Alert variant="destructive" className="mt-4 duration-300 animate-in fade-in-0 slide-in-from-bottom-1">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        {state.result && <AnalysisResults result={state.result} />}
      </CardContent>
    </Card>
  );
}

function AnalysisResults({ result }: { result: AnalysisResult }) {
  return (
    <div className="mt-6 space-y-6 duration-300 animate-in fade-in-0 slide-in-from-bottom-1" role="status">
      <Card className="bg-background">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          {result.isSafe ? (
            <CheckCircle className="h-5 w-5 text-green-500" />
          ) : (
            <XCircle className="h-5 w-5 text-red-500" />
          )}
          <CardTitle>Content Moderation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={result.isSafe ? 'text-green-400' : 'text-red-400'}>
            Status: {result.isSafe ? 'Safe for community' : 'Not safe'}
          </p>
          <p className="text-sm text-muted-foreground mt-1">Reason: {result.reason}</p>
        </CardContent>
      </Card>

      <Card className="bg-background">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle>AI Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{result.summary}</p>
        </CardContent>
      </Card>

      <Card className="bg-background">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          <Tag className="h-5 w-5 text-primary" />
          <CardTitle>Generated Tags & Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <h4 className="font-semibold text-sm mb-2">Tags:</h4>
              <div className="flex flex-wrap gap-2">
                {result.tags.map((tag: string) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-2">Categories:</h4>
              <div className="flex flex-wrap gap-2">
                {result.categories.map((cat: string) => (
                  <Badge key={cat} variant="outline">{cat}</Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
