import imgImage from "./4c2766da93c4359bb3763a1186e149073663aafa.png";
import imgBunBiteLogo from "./32d849c6b7d93d480bbff0a963aff6d28a3fdf9e.png";

function AtmosphericBackgroundImage() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[-27px_0_-27px_-19.5px] items-start justify-center" data-name="Atmospheric Background Image">
      <div className="flex h-[594px] items-center justify-center relative shrink-0 w-[429px]">
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <div className="h-[540px] relative w-[390px]" data-name="Image">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[171.63%] left-[-5%] max-w-none top-[-35.81%] w-[110%]" src={imgImage} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-gradient-to-b from-[rgba(19,19,19,0)] inset-[27px_0_27px_19.5px] to-[#131313] via-1/2 via-[rgba(19,19,19,0.8)]" data-name="Gradient" />
    </div>
  );
}

function BunBiteLogo() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="BunBite Logo">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgBunBiteLogo} />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-[#201f1f] relative rounded-[9999px] shrink-0 size-[128px]" data-name="Background+Border+Shadow">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
        <BunBiteLogo />
      </div>
      <div aria-hidden className="absolute border-4 border-[rgba(53,53,52,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.6)]" />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[152px] items-start pb-[24px] relative shrink-0 w-[128px]" data-name="Margin">
      <BackgroundBorderShadow />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col h-[12px] items-start pt-[8px] relative shrink-0 w-[48px]" data-name="Margin">
      <div className="bg-[#ff6b1a] h-[4px] relative rounded-[9999px] shrink-0 w-[48px]" data-name="Background" />
    </div>
  );
}

function BrandingSection() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Branding Section">
      <Margin />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[32px] text-center tracking-[-1.6px] uppercase whitespace-nowrap">
        <p className="leading-[40px]">BUNBITE</p>
      </div>
      <Margin1 />
    </div>
  );
}

function BrandingSectionMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0" data-name="Branding Section:margin">
      <BrandingSection />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[24px] text-center whitespace-nowrap">
        <p className="leading-[32px]">Big Bite, Better Taste.</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[280px] opacity-90 relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[18px] text-center whitespace-nowrap">
        <p className="leading-[28px]">{`Premium Burgers & Kebabs`}</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="content-stretch flex flex-col items-start px-[10.734px] relative size-full">
        <Container />
      </div>
    </div>
  );
}

function ValueProposition() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[252.8px]" data-name="Value Proposition">
      <Heading />
      <Margin2 />
    </div>
  );
}

function ValuePropositionMargin() {
  return (
    <div className="content-stretch flex flex-col h-[120px] items-start min-h-[72px] pt-[48px] relative shrink-0" data-name="Value Proposition:margin">
      <ValueProposition />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[30px] relative shrink-0 w-[185.59px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] left-1/2 text-[#591e00] text-[24px] text-center top-[15px] whitespace-nowrap">
        <p className="leading-[32px]">Explore BunBite</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff6b1a] content-stretch flex flex-col h-[44px] items-center justify-center overflow-clip relative rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(255,107,26,0.2),0px_4px_6px_-4px_rgba(255,107,26,0.2)] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0.1)] inset-0 opacity-0" data-name="Overlay" />
      <Container1 />
    </div>
  );
}

function CtaAndFooter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full" data-name="CTA and Footer">
      <Button />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(226,191,178,0.5)] text-center tracking-[2.8px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">OWNED BY VERAFIRA</p>
      </div>
    </div>
  );
}

function ContentArea() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content Area">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between px-[20px] py-[48px] relative size-full">
          <BrandingSectionMargin />
          <ValuePropositionMargin />
          <CtaAndFooter />
        </div>
      </div>
    </div>
  );
}

function MainSplashScreenContainer() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-start justify-center max-w-[390px] overflow-x-clip overflow-y-auto relative shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Main - Splash Screen Container">
      <AtmosphericBackgroundImage />
      <ContentArea />
      <div className="absolute bg-[rgba(255,107,26,0.05)] blur-[50px] left-[-128px] opacity-0 rounded-[9999px] size-[256px] top-[-128px]" data-name="Subtle Light Effect (Vanilla JS Micro-interaction)" />
    </div>
  );
}

export default function SplashScreen() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(19, 19, 19) 0%, rgb(19, 19, 19) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Splash Screen">
      <MainSplashScreenContainer />
    </div>
  );
}