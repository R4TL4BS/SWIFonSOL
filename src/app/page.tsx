import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/icons";
import { MemeGenerator } from "@/components/meme-generator";
import { BackgroundAnimation } from "@/components/background-animation";
import { Twitter, Send } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";

export default function Home() {
  return (
    <>
      <BackgroundAnimation />
      <div className="relative flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 overflow-x-hidden">
        
        <div className="absolute bottom-0 left-0 w-full h-1/3 md:h-1/2 -z-10">
          <Image
            src="https://placehold.co/1200x400.png"
            data-ai-hint="money pile"
            alt="Pile of money"
            layout="fill"
            objectFit="cover"
            objectPosition="bottom"
            className="opacity-50"
          />
        </div>
        
        <header className="w-full max-w-5xl mx-auto flex justify-between items-center py-4 z-10">
          <Logo className="h-16 w-16" />
          <Button>
            Connect Wallet
          </Button>
        </header>

        <main className="flex-grow w-full flex flex-col items-center justify-center gap-12 md:gap-16 lg:gap-20 text-center py-12 z-10">
          
          <section id="mission" className="w-full max-w-2xl flex flex-col items-center gap-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient-x">
              Welcome to SWIF
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-foreground/80">
              To bring humor, community, and unapologetic vibes to the Solana ecosystem.
            </p>
          </section>

          <section id="generator" className="w-full max-w-lg">
            <MemeGenerator />
          </section>

          <Separator className="w-1/2 max-w-md my-4 bg-border/30" />

          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
            <section id="tokenomics">
              <Card className="h-full bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Tokenomics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Coming Soon...</p>
                </CardContent>
              </Card>
            </section>
            
            <section id="community">
              <Card className="h-full bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Join the SWIF Pack</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <Button asChild variant="outline" className="w-full sm:w-auto hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Link href="#" target="_blank">
                      <Twitter className="mr-2" />
                      Twitter / X
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Link href="#" target="_blank">
                      <Send className="mr-2" />
                      Telegram
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </section>
          </div>

        </main>
        
        <footer className="w-full max-w-5xl mx-auto text-center py-6 text-foreground/60 z-10">
          <p>&copy; {new Date().getFullYear()} SWIF. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
