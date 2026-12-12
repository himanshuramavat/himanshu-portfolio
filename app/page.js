import Header from "@/components/Header";
import IntroAnimation from "@/components/IntroAnimation";

export default function Home() {
  return (
    // Full-screen "Hello" Lottie intro plays once per page load, then fades out
    // and reveals the hero (which is kept hidden until then).
    <IntroAnimation>
      <Header />
    </IntroAnimation>
  );
}
