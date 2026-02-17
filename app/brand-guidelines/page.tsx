import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PawPrintBackground } from "@/components/icons";

export default function BrandGuidelinesPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">
              Pet<span className="text-[#FF6B6B]">Speak</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link href="/" className="text-gray-600 hover:text-[#FF6B6B] transition-colors">
                Home
              </Link>
              <Link href="/brand-guidelines" className="text-[#FF6B6B] font-medium">
                Brand Guidelines
              </Link>
            </nav>
            <Button className="bg-[#FF6B6B] hover:bg-[#FF6B6B]/90">
              Get Early Access
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero for page */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#2D3436] mb-4">
              Brand Guidelines
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to know about the PetSpeak brand identity, voice, and visual style.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-16">
              {/* Brand Identity */}
              <section>
                <h2 className="text-3xl font-bold text-[#2D3436] mb-6">Brand Identity</h2>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-500 mb-1">Brand Name</h3>
                      <p className="text-2xl font-bold text-[#2D3436]">PetSpeak</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-500 mb-1">Tagline</h3>
                      <p className="text-2xl font-bold text-[#FF6B6B]">&quot;What&apos;s on their mind?&quot;</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-500 mb-1">Business Purpose</h3>
                      <p className="text-[#2D3436]">
                        A pet tech company that creates AI-powered wearable devices to translate animal vocalizations and body language into human-readable insights.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Colors */}
              <section>
                <h2 className="text-3xl font-bold text-[#2D3436] mb-6">Colors</h2>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <p className="text-gray-600 mb-6">
                    Our color palette is playful, energetic, and approachable while maintaining a modern tech feel.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { name: "Primary", color: "#FF6B6B", description: "Playful, friendly energy" },
                      { name: "Secondary", color: "#4ECDC4", description: "Calming, trust, tech" },
                      { name: "Accent", color: "#FFE66D", description: "Joy, highlights" },
                      { name: "Background", color: "#F7F9FC", description: "Clean, modern" },
                      { name: "Text Dark", color: "#2D3436", description: "Charcoal gray" },
                      { name: "Text Light", color: "#FFFFFF", description: "On dark backgrounds" },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center gap-4">
                        <div
                          className="w-16 h-16 rounded-xl shadow-md"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <p className="font-semibold text-[#2D3436]">{item.name}</p>
                          <p className="text-sm text-gray-600 font-mono">{item.color}</p>
                          <p className="text-sm text-gray-500">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Typography */}
              <section>
                <h2 className="text-3xl font-bold text-[#2D3436] mb-6">Typography</h2>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <p className="text-gray-600 mb-6">
                    We use Nunito for headings and Poppins for body text to achieve a friendly yet professional look.
                  </p>

                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Primary Font (Nunito)</h3>
                      <p className="text-gray-600 mb-4">Use for: Hero text, H1, H2, navigation, buttons</p>
                      <link
                        href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap"
                        rel="stylesheet"
                      />
                      <div className="space-y-2">
                        <p className="text-4xl font-bold text-[#2D3436]" style={{ fontFamily: 'Nunito, var(--font-nunito), rounded sans' }}>
                          Hero Heading (4rem / 64px)
                        </p>
                        <p className="text-3xl font-bold text-[#2D3436]" style={{ fontFamily: 'Nunito, var(--font-nunito), rounded sans' }}>
                          H1 (3rem / 48px)
                        </p>
                        <p className="text-2xl font-bold text-[#2D3436]" style={{ fontFamily: 'Nunito, var(--font-nunito), rounded sans' }}>
                          H2 (2rem / 32px)
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Secondary Font (Poppins)</h3>
                      <p className="text-gray-600 mb-4">Use for: Body copy, captions, form elements</p>
                      <link
                        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
                        rel="stylesheet"
                      />
                      <div className="space-y-2">
                        <p className="text-lg text-lg text-[#2D3436]" style={{ fontFamily: 'Poppins, var(--font-poppins), sans-serif' }}>
                          Body (1.125rem / 18px)
                        </p>
                        <p className="text-sm text-sm text-gray-500" style={{ fontFamily: 'Poppins, var(--font-poppins), sans-serif' }}>
                          Caption (0.875rem / 14px)
                        </p>
                        <p className="text-sm font-medium text-sm text-[#2D3436]" style={{ fontFamily: 'Poppins, var(--font-poppins), sans-serif' }}>
                          Button (1rem / 16px)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Voice & Tone */}
              <section>
                <h2 className="text-3xl font-bold text-[#2D3436] mb-6">Voice & Tone</h2>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold text-[#FF6B6B] mb-3">Playful and Friendly</h3>
                      <p className="text-gray-700 leading-relaxed">
                        We&apos;re not a stuffy tech company. We&apos;re pet lovers who happen to be engineers. Our language is warm, inviting, and occasionally sprinkled with cute phrases. Emojis are welcome when appropriate.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#FF6B6B] mb-3">Speak Like a Pet-Loving Engineer</h3>
                      <p className="text-gray-700 leading-relaxed">
                        We simplify AI concepts without dumbing them down. Explain things clearly, confidently, and with genuine excitement about what our technology can do.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#FF6B6B] mb-3">Warmth and Tech in Balance</h3>
                      <p className="text-gray-700 leading-relaxed">
                        The emotional bond between pet and owner is our cornerstone. Even technical descriptions should feel relatable to a pet parent first, tech enthusiast second.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Logo Concept */}
              <section>
                <h2 className="text-3xl font-bold text-[#2D3436] mb-6">Logo Concept</h2>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xl font-bold text-[#2D3436] mb-4">Do&apos;s</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <span className="text-[#4ECDC4] mt-1">✓</span>
                          <span className="text-gray-700">Use the collar with speech bubble symbol</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#4ECDC4] mt-1">✓</span>
                          <span className="text-gray-700">Maintain clear space around the logo</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#4ECDC4] mt-1">✓</span>
                          <span className="text-gray-700">Use our brand colors prominently</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#4ECDC4] mt-1">✓</span>
                          <span className="text-gray-700">Keep it friendly and approachable</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#2D3436] mb-4">Don&apos;ts</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF6B6B] mt-1">✗</span>
                          <span className="text-gray-700">Don&apos;t stretch or distort the logo</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF6B6B] mt-1">✗</span>
                          <span className="text-gray-700">Don&apos;t use colors outside our palette</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF6B6B] mt-1">✗</span>
                          <span className="text-gray-700">Don&apos;t make it overly serious</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-[#FF6B6B] mt-1">✗</span>
                          <span className="text-gray-700">Don&apos;t add drop shadows or gradients</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-[#2D3436] mb-4">Quick Links</h3>
                  <nav className="space-y-3">
                    <a href="#identity" className="block text-gray-600 hover:text-[#FF6B6B] transition-colors">
                      Brand Identity
                    </a>
                    <a href="#colors" className="block text-gray-600 hover:text-[#FF6B6B] transition-colors">
                      Colors
                    </a>
                    <a href="#typography" className="block text-gray-600 hover:text-[#FF6B6B] transition-colors">
                      Typography
                    </a>
                    <a href="#voice" className="block text-gray-600 hover:text-[#FF6B6B] transition-colors">
                      Voice & Tone
                    </a>
                    <a href="#logo" className="block text-gray-600 hover:text-[#FF6B6B] transition-colors">
                      Logo Concept
                    </a>
                  </nav>
                </div>

                <div className="bg-gradient-to-br from-[#FF6B6B] to-[#4ECDC4] rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-bold mb-3">Need Help?</h3>
                  <p className="text-white/90 mb-4">
                    Questions about using our brand assets? Contact the team.
                  </p>
                  <Button className="w-full bg-white text-[#FF6B6B] hover:bg-gray-100">
                    Contact Us
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Back to home */}
          <div className="mt-16 text-center">
            <Link href="/">
              <Button
                variant="outline"
                className="border-2 border-[#2D3436] text-[#2D3436] hover:bg-[#2D3436] hover:text-white"
              >
                ← Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#2D3436] text-white py-12 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-xl font-bold">
                Pet<span className="text-[#FF6B6B]">Speak</span>
              </p>
              <p className="text-gray-400 text-sm mt-1">
                © 2025 PetSpeak. Brand Guidelines v1.0
              </p>
            </div>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/brand-guidelines" className="text-white">
                Brand Guidelines
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
