import svgPaths from "./svg-56v41fj92y";
import imgImage from "./9761b65d4b867a5817f2cd967bad79514efe5fb9.png";
import imgImage1 from "./c8c14f39fa257b18c2b0258945325c676f1aeb3b.png";
import imgImage2 from "./182ce9f526f27dfcf0711cf6b34247d2fe03210b.png";

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ff6b1a] text-[32px] text-shadow-[0px_0px_20px_rgba(255,107,26,0.4)] tracking-[-0.64px] w-full">
        <p className="leading-[40px]">Deals Worth Biting Into</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[280px] relative shrink-0 w-[280px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px] mb-0">Satisfy your cravings with these</p>
        <p className="leading-[24px] mb-0">exclusive BunBite combos at</p>
        <p className="leading-[24px]">unbeatable prices.</p>
      </div>
    </div>
  );
}

function PromoHeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Promo Header Section">
      <Heading />
      <Container />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[24px] whitespace-nowrap">
        <p className="leading-[32px] mb-0">BunBite</p>
        <p className="leading-[32px]">Combo</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Burger + Fries + Drink</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[156.53px]" data-name="Container">
      <Heading1 />
      <Container4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-end mb-[-0.5px] opacity-60 relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb4ab] text-[14px] text-right tracking-[0.7px] whitespace-nowrap">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[20px] line-through">Rp53.000</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[1.5px] relative shrink-0" data-name="Container">
      <Container6 />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[28px] text-right whitespace-nowrap">
        <p className="leading-[32px]">Rp45.000</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-end justify-between relative shrink-0 w-full" data-name="Container">
      <Container3 />
      <Container5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[20.7px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="21" preserveAspectRatio="none" viewBox="0 0 20.7 21" width="20.7">
        <g id="Container">
          <path d={svgPaths.p7fb5300} fill="var(--fill-0, #360F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff6b1a] content-stretch flex gap-[8px] items-center justify-center py-[12px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <Container7 />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#360f00] text-[14px] text-center tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">CLAIM DEAL</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[24px] relative size-full">
        <Container2 />
        <Button />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#ff6b1a] left-[17px] rounded-[9999px] top-[16px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[3px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#360f00] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
          <p className="leading-[20px]">SAVE 15%</p>
        </div>
      </div>
    </div>
  );
}

function FeaturedBunBiteCombo() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(31,31,31,0.7)] relative rounded-[12px] shrink-0 w-full" data-name="Featured: BunBite Combo">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="h-[256px] relative shrink-0 w-full" data-name="Image">
          <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-17.5%] max-w-none top-0 w-[135%]" src={imgImage} />
          </div>
        </div>
        <Container1 />
        <Background />
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[18px] w-full">
        <p className="leading-[22.5px]">Kebab Combo</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] w-full">
        <p className="leading-[20px]">Original Beef + Sides</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#ffdb9d] text-[20px] whitespace-nowrap">
        <p className="leading-[30px]">Rp38.000</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #6B4B00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#feb700] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container13 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Button1 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container11 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative self-stretch shrink-0 w-[232px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between pb-[16px] pt-[15px] px-[16px] relative size-full">
        <Container9 />
        <Margin />
      </div>
    </div>
  );
}

function SideBySideListForOthers() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(31,31,31,0.7)] h-[132px] relative rounded-[12px] shrink-0 w-full" data-name="Side by Side / List for others">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="relative self-stretch shrink-0 w-[116px]" data-name="Image">
          <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-53.23%] max-w-none top-0 w-[206.45%]" src={imgImage1} />
          </div>
        </div>
        <Container8 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[18px] w-full">
        <p className="leading-[22.5px]">Couple Package</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] w-full">
        <p className="leading-[20px] mb-0">2 Burgers + 2 Sides + 2</p>
        <p className="leading-[20px]">Drinks</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Container16 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#ffdb9d] text-[20px] whitespace-nowrap">
        <p className="leading-[30px]">Rp85.000</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 14 14" width="14">
        <g id="Container">
          <path d={svgPaths.p2bb32400} fill="var(--fill-0, #6B4B00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#feb700] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container19 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container18 />
      <Button2 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container17 />
    </div>
  );
}

function Container14() {
  return (
    <div className="relative self-stretch shrink-0 w-[232px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between pb-[16px] pt-[15px] px-[16px] relative size-full">
        <Container15 />
        <Margin1 />
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(31,31,31,0.7)] h-[152px] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div className="content-stretch flex items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="relative self-stretch shrink-0 w-[116px]" data-name="Image">
          <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-[-69.05%] max-w-none top-0 w-[238.09%]" src={imgImage2} />
          </div>
        </div>
        <Container14 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function PromotionalCardsBentoGridList() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Promotional Cards Bento Grid / List">
      <FeaturedBunBiteCombo />
      <SideBySideListForOthers />
      <OverlayBorderShadowOverlayBlur />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 4">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffdbcd] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">MORE BITES</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[20px] underline">View Menu</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Link />
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[29.333px] relative shrink-0 w-[24px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="29.3333" preserveAspectRatio="none" viewBox="0 0 24 29.3333" width="24">
        <g id="Container">
          <path d={svgPaths.p1ee4be80} fill="var(--fill-0, #FFB596)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0" data-name="Margin">
      <Container22 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#2a2a2a] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="Background">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[16px] relative size-full">
          <Margin2 />
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
            <p className="leading-[20px]">Free Dessert</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Min. Rp150k</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[21.333px] relative shrink-0 w-[29.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="21.3333" preserveAspectRatio="none" viewBox="0 0 29.3333 21.3333" width="29.3333">
        <g id="Container">
          <path d={svgPaths.p10838680} fill="var(--fill-0, #FFDB9D)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0" data-name="Margin">
      <Container23 />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#2a2a2a] flex-[1_0_0] min-w-px relative rounded-[12px]" data-name="Background">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[16px] relative size-full">
          <Margin3 />
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
            <p className="leading-[20px]">Free Delivery</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[18px]">Promo Code: BITEFREE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Background1 />
      <Background2 />
    </div>
  );
}

function ExtraOfferingsSection() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Extra Offerings Section">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Main() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-start left-0 pt-[24px] px-[20px] right-0 top-[44px]" data-name="Main">
      <PromoHeaderSection />
      <PromotionalCardsBentoGridList />
      <ExtraOfferingsSection />
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Terms of Service</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16.01px] items-start relative size-full">
        <Link1 />
        <Link2 />
      </div>
    </div>
  );
}

function FooterForContext() {
  return (
    <div className="absolute bg-[#0e0e0e] content-stretch flex flex-col gap-[8px] items-center left-0 pb-[24px] pt-[25px] px-[20px] right-0 top-[1233px]" data-name="Footer for context">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t inset-0 pointer-events-none" />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[24px] text-center tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[32px]">BUNBITE</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">© 2024 BunBite Premium. All rights reserved.</p>
      </div>
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[12px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 18 12" width="18">
        <g id="Container">
          <path d={svgPaths.p2bce57c0} fill="var(--fill-0, #FFB596)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[6px] relative shrink-0" data-name="Button">
      <Container25 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[24px] tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[32px]">BUNBITE</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.982px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 19.9815 20" width="19.9815">
        <g id="Container">
          <path d={svgPaths.pb5c2400} fill="var(--fill-0, #FFB596)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[6px] relative shrink-0" data-name="Button">
      <Container27 />
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute bg-[#131313] content-stretch drop-shadow-[0px_4px_6px_rgba(0,0,0,0.4)] flex h-[44px] items-center justify-between left-0 px-[20px] right-0 top-0" data-name="Header - TopAppBar">
      <Button3 />
      <Container26 />
      <Button4 />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[18px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 16 18" width="16">
        <g id="Container">
          <path d={svgPaths.p12a32500} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Home</p>
      </div>
    </div>
  );
}

function LinkHome() {
  return (
    <div className="relative shrink-0" data-name="Link - Home">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container28 />
        <Container29 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 18 18" width="18">
        <g id="Container">
          <path d={svgPaths.p5dfbb10} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Menu</p>
      </div>
    </div>
  );
}

function LinkMenu() {
  return (
    <div className="relative shrink-0" data-name="Link - Menu">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container30 />
        <Container31 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[20px] relative shrink-0 w-[19.975px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 19.975 20" width="19.975">
        <g id="Container">
          <path d={svgPaths.p34fba800} fill="var(--fill-0, #591E00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#591e00] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Promo</p>
      </div>
    </div>
  );
}

function LinkPromoActive() {
  return (
    <div className="bg-[#ff6b1a] relative rounded-[9999px] shrink-0" data-name="Link - Promo (Active)">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[16px] py-[4px] relative size-full">
        <Container32 />
        <Container33 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[19px] relative shrink-0 w-[21.976px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="19" preserveAspectRatio="none" viewBox="0 0 21.9758 19" width="21.9758">
        <g id="Container">
          <path d={svgPaths.p345cae00} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Cart</p>
      </div>
    </div>
  );
}

function LinkCart() {
  return (
    <div className="relative shrink-0" data-name="Link - Cart">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container34 />
        <Container35 />
      </div>
    </div>
  );
}

function BottomNavBar() {
  return (
    <div className="absolute bg-[#201f1f] bottom-0 content-stretch drop-shadow-[0px_-4px_6px_rgba(0,0,0,0.4)] flex gap-[40.2px] items-center left-0 pb-[8px] pl-[36.13px] pr-[36.12px] pt-[9px] rounded-tl-[12px] rounded-tr-[12px] w-[390px]" data-name="BottomNavBar">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none rounded-tl-[12px] rounded-tr-[12px]" />
      <LinkHome />
      <LinkMenu />
      <LinkPromoActive />
      <LinkCart />
    </div>
  );
}

export default function PromoPage() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(19, 19, 19) 0%, rgb(19, 19, 19) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Promo Page">
      <Main />
      <FooterForContext />
      <HeaderTopAppBar />
      <BottomNavBar />
    </div>
  );
}