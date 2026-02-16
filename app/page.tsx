import { HeroSection } from '@/components/hero-section'
import { FeaturesGrid } from '@/components/features-grid'
import { AudioDemoPlayer } from '@/components/audio-demo-player'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground dark">
      <HeroSection />
      <FeaturesGrid />
      <div id="demo-section">
        <AudioDemoPlayer />
      </div>

      {/* Footer CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/30 bg-card/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready to revolutionize your broadcast?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join leading broadcasters using FooCom for next-generation sports commentary
          </p>
          <button className="bg-accent hover:bg-accent/90 text-background font-bold px-8 py-3 rounded-lg shadow-lg shadow-accent/50 hover:shadow-accent/75 transition-all">
            Start Your Free Trial
          </button>
        </div>
      </section>
    </main>
  )
}
