"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { generateSolanaMeme, type GenerateSolanaMemeOutput } from "@/ai/flows/generate-solana-meme";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Twitter, Download, Copy } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  topic: z.string().min(2, {
    message: "Topic must be at least 2 characters.",
  }).max(50, {
    message: "Topic must be at most 50 characters."
  }),
});

export function MemeGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateSolanaMemeOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const memeResult = await generateSolanaMeme({ topic: values.topic });
      setResult(memeResult);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem generating your meme. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  const shareOnX = () => {
    if (!result) return;
    const text = encodeURIComponent(result.memeText + " #DeFi #Crypto #ToTheMoon #SWIF #Solana #MemeCoin $SWIF");
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank');
  };

  const downloadImage = () => {
    if (!result?.memeImage) return;
    const link = document.createElement('a');
    link.href = result.memeImage;
    link.download = 'swif-meme.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const copyImage = async () => {
    if (!result?.memeImage) return;
    try {
      const response = await fetch(result.memeImage);
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ]);
      toast({
        title: "Image Copied!",
        description: "You can now paste the image on X.",
      });
    } catch (error) {
      console.error('Failed to copy image: ', error);
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Couldn't copy image to clipboard. Please use the download button instead.",
      });
    }
  };


  return (
    <Card className="w-full max-w-lg bg-card/80 backdrop-blur-sm shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Solana Meme Generator</CardTitle>
        <CardDescription>Create a fun meme about Solana and share it with the world.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meme Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., To the moon!" {...field} disabled={loading} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} className="w-full bg-primary hover:bg-primary/90 transition-all">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Meme"
              )}
            </Button>
          </form>
        </Form>

        {loading && (
          <div className="mt-6 flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Generating your masterpiece...</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-6 space-y-4">
            <Card className="bg-background/50">
                <CardHeader>
                    <CardTitle className="text-lg">Your Meme:</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="mb-4 italic text-foreground/90">"{result.memeText}"</p>
                    {result.memeImage && (
                        <div className="relative aspect-square w-full">
                            <Image
                            src={result.memeImage}
                            alt="Generated Meme"
                            fill={true}
                            style={{objectFit: 'contain'}}
                            className="rounded-md"
                            />
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                      <Button onClick={copyImage} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors">
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Image
                      </Button>
                      <Button onClick={shareOnX} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-colors">
                          <Twitter className="mr-2 h-4 w-4" />
                          Share Text on X
                      </Button>
                    </div>
                    <Button onClick={downloadImage} variant="outline" className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                </CardFooter>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
