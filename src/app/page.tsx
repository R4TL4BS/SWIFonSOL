
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BackgroundAnimation } from "@/components/background-animation";
import { Twitter, Send } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";
import { MemeGenerator } from "@/components/meme-generator";

export default function Home() {
  return (
    <>
      <BackgroundAnimation />
      <div className="relative flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 overflow-x-hidden">
        
        <header className="w-full max-w-5xl mx-auto flex justify-end items-center py-4 z-10 h-14">
          {/* Connect Wallet button removed */}
        </header>

        <main className="flex-grow w-full flex flex-col items-center justify-center gap-12 md:gap-16 lg:gap-20 text-center py-12 z-10">
          
          <section id="mission" className="w-full max-w-2xl flex flex-col items-center gap-4">
            <Image
              src="/SWIF Logo.png"
              alt="SWIF Logo"
              width={128}
              height={128}
              className="h-32 w-32 mb-4"
            />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient-x">
              Welcome to SWIF
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-foreground/80">
              Why be a sheep, when you can be the shit!
            </p>
          </section>
          
          <section className="w-full max-w-lg flex flex-col items-center gap-2">
            <h2 className="text-2xl font-bold text-accent">Weekly Meme Contest</h2>
            <p className="text-lg text-foreground/80">
              Big airdrop reward for the best meme of the week!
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
                    <Link href="https://x.com/SWIF_Token" target="_blank">
                      <Twitter className="mr-2" />
                      Twitter / X
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full sm:w-auto hover:bg-accent hover:text-accent-foreground transition-colors">
                    <Link href="https://t.me/+EzHtGg18--YxZjI0" target="_blank">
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
