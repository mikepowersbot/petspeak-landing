import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ActivityIcon,
  BatteryIcon,
  WifiIcon,
  HeartIcon,
  PawPrintBackground,
} from "@/components/icons";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F9FC] via-white to-[#F1F5F9] py-20 lg:py-32">
        <PawPrintBackground />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge
                variant="secondary"
                className="mb-6 bg-[#FFE66D] text-[#2D3436] hover:bg-[#FFE66D]/80"
              >
                🎉 Now in Early Access
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-[#2D3436]">
                What&apos;s on <span className="text-[#FF6B6B]">their mind</span>?
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                PetSpeak uses AI to translate your pet&apos;s thoughts in real-time.
                Understand barks, meows, and emotions like never before.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  Get Early Access
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#4ECDC4] text-[#4ECDC4] hover:bg-[#4ECDC4] hover:text-white text-lg px-8 py-6 rounded-full transition-all"
                >
                  See How It Works
                </Button>
              </div>
            </div>

            {/* Cute Pet Illustration */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md">
                {/* Speech bubbles */}
                <div className="absolute -top-8 -left-8 bg-white rounded-2xl shadow-lg p-4 max-w-[160px] animate-bounce">
                  <p className="text-sm font-semibold text-[#2D3436]">
                    I love you!
                  </p>
                  <div className="absolute bottom-[-8px] left-8 w-4 h-4 bg-white rotate-45"></div>
                </div>

                <div className="absolute top-1/4 -right-4 bg-white rounded-2xl shadow-lg p-3 max-w-[140px]">
                  <p className="text-sm font-medium text-[#2D3436]">
                    Feed me!
                  </p>
                  <div className="absolute bottom-[-8px] right-6 w-4 h-4 bg-white rotate-45"></div>
                </div>

                <div className="absolute -bottom-4 left-1/4 bg-white rounded-2xl shadow-lg p-3 max-w-[120px]">
                  <p className="text-sm text-[#2D3436]">
                    Play time!
                  </p>
                  <div className="absolute top-[-8px] left-6 w-4 h-4 bg-white -rotate-45"></div>
                </div>

                {/* Main pet illustration - Dog wearing collar */}
                <div className="relative bg-gradient-to-br from-[#4ECDC4]/20 to-[#FF6B6B]/20 rounded-3xl p-8 shadow-2xl">
                  <div className="aspect-square bg-gradient-to-br from-[#E0F7FA] to-[#FFEBEE] rounded-full flex items-center justify-center">
                    <svg
                      viewBox="0 0 200 200"
                      className="w-full h-full"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Dog face */}
                      <circle cx="100" cy="100" r="70" fill="#F4A460" />
                      {/* Ears */}
                      <ellipse cx="45" cy="70" rx="25" ry="35" fill="#D2691E" />
                      <ellipse cx="155" cy="70" rx="25" ry="35" fill="#D2691E" />
                      {/* Eyes */}
                      <circle cx="80" cy="90" r="10" fill="#2D3436" />
                      <circle cx="120" cy="90" r="10" fill="#2D3436" />
                      <circle cx="82" cy="88" r="3" fill="white" />
                      <circle cx="122" cy="88" r="3" fill="white" />
                      {/* Nose */}
                      <ellipse cx="100" cy="115" rx="12" ry="10" fill="#2D3436" />
                      {/* Mouth */}
                      <path
                        d="M100 125 Q90 135 80 128"
                        stroke="#2D3436"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path
                        d="M100 125 Q110 135 120 128"
                        stroke="#2D3436"
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                      {/* Collar */}
                      <rect x="50" y="150" width="100" height="15" rx="5" fill="#FF6B6B" />
                      <circle cx="100" cy="157" r="8" fill="#FFE66D" />
                      {/* Tag */}
                      <circle cx="100" cy="170" r="5" fill="#4ECDC4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              Why Choose PetSpeak?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology packed into a sleek, comfortable collar that your pet will love.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-2 border-[#4ECDC4]/20 hover:border-[#4ECDC4]/60 transition-all duration-300 rounded-2xl hover:shadow-xl">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#4ECDC4]/20 rounded-full flex items-center justify-center mb-4">
                  <ActivityIcon className="w-6 h-6 text-[#4ECDC4]" />
                </div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-2">
                  Real-Time Translation
                </h3>
                <p className="text-gray-600">
                  Instantly converts barks, meows, and body language into readable human language.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#FF6B6B]/20 hover:border-[#FF6B6B]/60 transition-all duration-300 rounded-2xl hover:shadow-xl">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#FF6B6B]/20 rounded-full flex items-center justify-center mb-4">
                  <BatteryIcon className="w-6 h-6 text-[#FF6B6B]" />
                </div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-2">
                  7-Day Battery Life
                </h3>
                <p className="text-gray-600">
                  Long-lasting battery that keeps up with your pet&apos;s adventures without frequent charging.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#FFE66D]/40 hover:border-[#FFE66D]/70 transition-all duration-300 rounded-2xl hover:shadow-xl">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#FFE66D]/30 rounded-full flex items-center justify-center mb-4">
                  <WifiIcon className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-2">
                  Easy App Setup
                </h3>
                <p className="text-gray-600">
                  User-friendly smartphone app that pairs seamlessly and provides intuitive insights.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#2D3436]/20 hover:border-[#2D3436]/40 transition-all duration-300 rounded-2xl hover:shadow-xl">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#2D3436]/10 rounded-full flex items-center justify-center mb-4">
                  <HeartIcon className="w-6 h-6 text-[#2D3436]" />
                </div>
                <h3 className="text-xl font-bold text-[#2D3436] mb-2">
                  Emotion Detection
                </h3>
                <p className="text-gray-600">
                  AI recognizes emotions like happiness, anxiety, hunger, and even jealousy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[#F7F9FC]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              What Pet Parents Are Saying
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of happy pet owners who now understand their furry friends better.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white rounded-2xl shadow-lg border-none">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#FFE66D] text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  &quot;Now I know my cat thinks I&apos;m a terrible hunter. She&apos;s not wrong!&quot;
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-[#2D3436]">Lisa M.</p>
                  <p className="text-sm text-gray-500">Cat parent to Whiskers</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-2xl shadow-lg border-none">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#FFE66D] text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  &quot;My dog was barking at the wall because he wanted a snack. Game changer!&quot;
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-[#2D3436]">Marcus R.</p>
                  <p className="text-sm text-gray-500">Dog dad of two</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white rounded-2xl shadow-lg border-none">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#FFE66D] text-xl">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  &quot;I never realized my dog was so positive and upbeat. This collar is magic.&quot;
                </p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-[#2D3436]">Sarah K.</p>
                  <p className="text-sm text-gray-500">Puppy owner</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF6B6B] to-[#4ECDC4]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Understand Your Pet?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join the early access program and be among the first to experience the future of pet communication.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-[#FF6B6B] hover:bg-gray-100 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Get Early Access
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[#FF6B6B] text-lg px-8 py-6 rounded-full transition-all"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2D3436] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Pet<span className="text-[#FF6B6B]">Speak</span>
              </h3>
              <p className="text-gray-400">
                Translating pet thoughts into human language with AI.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>How It Works</li>
                <li>Pricing</li>
                <li>FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About</li>
                <li>Contact</li>
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 PetSpeak. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#4ECDC4] transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-[#FF6B6B] transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
