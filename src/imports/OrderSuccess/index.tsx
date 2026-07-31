import svgPaths from "./svg-tb8touyfah";
import imgAb6AXuB41OfgHdw51EKjBs9UvOCpDCPj5YfNOmKfBoJx1Cct5FwdW6XmNcjzOUoai5TRmNDtxwgZju4P3VoRBybGu10QMx0WOkTCd8MunW2It1E2MzhA6LTfoio1Vkf14855XoUckGJgs0UEvSYjoDshHsrTegmnLruuIw9SWs6MSg8RqGz5PGlwEfgfVlbifz2S8JupK4V48P1DL7GDmQp3NsTdXXgLgB3IDcgEOteVh7OfXFcI from "./3b939f7d32edb93eb8354ddd4e694cea0c82ecc1.png";

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ff6b1a] text-[32px] text-center tracking-[-1.6px] whitespace-nowrap">
        <p className="leading-[40px]">Order Received!</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[280px] relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[18px] text-center whitespace-nowrap">
        <p className="leading-[28px] mb-0">Thank you for ordering from</p>
        <p>
          <span className="[word-break:break-word] font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[28px] text-[#ffb596]">BunBite</span>
          <span className="leading-[28px]">.</span>
        </p>
      </div>
    </div>
  );
}

function HeadlineConfirmationText() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[235.2px]" data-name="Headline & Confirmation Text">
      <Heading />
      <Container />
    </div>
  );
}

function HeadlineConfirmationTextMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[55px] pb-[40px] top-[208px]" data-name="Headline & Confirmation Text:margin">
      <HeadlineConfirmationText />
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 size-[53.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="53.3333" preserveAspectRatio="none" viewBox="0 0 53.3333 53.3333" width="53.3333">
        <g id="Container">
          <path d={svgPaths.p29600600} fill="var(--fill-0, #591E00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#ff6b1a] content-stretch drop-shadow-[0px_0px_10px_rgba(255,107,26,0.3)] flex items-center justify-center relative rounded-[9999px] shrink-0 size-[128px]" data-name="Background+Shadow">
      <Container1 />
    </div>
  );
}

function SuccessAnimationIconArea() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Success Animation/Icon Area">
      <BackgroundShadow />
      <div className="absolute bg-[#ffdb9d] right-[-8px] rounded-[9999px] size-[16px] top-[-8px]" data-name="Decorative Sparks" />
      <div className="-translate-y-1/2 absolute bg-[#ffb596] left-[-16px] rounded-[9999px] size-[12px] top-[calc(50%+6px)]" data-name="Background" />
    </div>
  );
}

function SuccessAnimationIconAreaMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[131px] pb-[40px] top-[40px]" data-name="Success Animation/Icon Area:margin">
      <SuccessAnimationIconArea />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[20px]">Order Status</p>
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#feb700] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[12px] py-[4px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#6b4b00] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
          <p className="leading-[18px]">PREPARING</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(90,65,55,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[13px] relative size-full">
        <Container2 />
        <Background />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Order Number</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">#BB-88921</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Name</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Ultimate Flame Burger</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Container9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Type</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Dine-in (Table 4)</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start pt-[8px] relative size-full">
        <Container4 />
        <Container7 />
        <Container10 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[24px] whitespace-nowrap">
          <p className="leading-[32px]">Total Paid</p>
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[28px] whitespace-nowrap">
          <p className="leading-[32px]">$24.50</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(90,65,55,0.3)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pt-[13px] relative size-full">
        <Container13 />
        <Container14 />
      </div>
    </div>
  );
}

function OrderDetailsCard() {
  return (
    <div className="-translate-y-1/2 absolute bg-[#2a2a2a] content-stretch flex flex-col gap-[12px] items-start left-[20px] p-[25px] right-[20px] rounded-[12px] top-[calc(50%+38px)]" data-name="Order Details Card">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" data-name="Order Details Card:shadow" />
      <HorizontalBorder />
      <Container3 />
      <HorizontalBorder1 />
    </div>
  );
}

function Ab6AXuB41OfgHdw51EKjBs9UvOCpDCPj5YfNOmKfBoJx1Cct5FwdW6XmNcjzOUoai5TRmNDtxwgZju4P3VoRBybGu10QMx0WOkTCd8MunW2It1E2MzhA6LTfoio1Vkf14855XoUckGJgs0UEvSYjoDshHsrTegmnLruuIw9SWs6MSg8RqGz5PGlwEfgfVlbifz2S8JupK4V48P1DL7GDmQp3NsTdXXgLgB3IDcgEOteVh7OfXFcI() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="AB6AXuB41OFGHdw51EKjBS9UvOCpD-CPj5YfNOmKfBoJx1CCT5fwdW6xmNcjzOUoai5tRm_NDtxwgZJU4p3voRBybGU10qMx0wOK-tCd8_MunW2IT1e2mzhA6lTFOIO1VKF14855XOUckG-Jgs0uEvSYjoDSHHsrTegmnLRUUIw9sWs6MSg8rqGz5PGlwEfgfVLBIFZ2S8JupK4V48P1dL7GDmQp3NsTdXXgLG-B3iDcg-EOteVH7OfX-fcI">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[150.5%] left-0 max-w-none top-[-25.25%] w-full" src={imgAb6AXuB41OfgHdw51EKjBs9UvOCpDCPj5YfNOmKfBoJx1Cct5FwdW6XmNcjzOUoai5TRmNDtxwgZju4P3VoRBybGu10QMx0WOkTCd8MunW2It1E2MzhA6LTfoio1Vkf14855XoUckGJgs0UEvSYjoDshHsrTegmnLruuIw9SWs6MSg8RqGz5PGlwEfgfVlbifz2S8JupK4V48P1DL7GDmQp3NsTdXXgLgB3IDcgEOteVh7OfXFcI} />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">View Progress</p>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.4)] inset-px opacity-0" data-name="Overlay">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container15 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="11.6667" preserveAspectRatio="none" viewBox="0 0 8.16667 11.6667" width="8.16667">
        <g id="Container">
          <path d={svgPaths.p1fc76680} fill="var(--fill-0, #FFB596)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[12px] whitespace-nowrap">
        <p className="leading-[18px]">Arriving in 15 mins</p>
      </div>
    </div>
  );
}

function OverlayOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(19,19,19,0.8)] bottom-[9px] left-[9px] rounded-[9999px]" data-name="Overlay+OverlayBlur">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
        <Container16 />
        <Container17 />
      </div>
    </div>
  );
}

function DeliveryMapVisualContextSimulated() {
  return (
    <div className="bg-[#201f1f] h-[128px] relative rounded-[12px] shrink-0 w-full" data-name="Delivery Map/Visual Context (Simulated)">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Ab6AXuB41OfgHdw51EKjBs9UvOCpDCPj5YfNOmKfBoJx1Cct5FwdW6XmNcjzOUoai5TRmNDtxwgZju4P3VoRBybGu10QMx0WOkTCd8MunW2It1E2MzhA6LTfoio1Vkf14855XoUckGJgs0UEvSYjoDshHsrTegmnLruuIw9SWs6MSg8RqGz5PGlwEfgfVlbifz2S8JupK4V48P1DL7GDmQp3NsTdXXgLgB3IDcgEOteVh7OfXFcI />
        <Overlay />
        <OverlayOverlayBlur />
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function DeliveryMapVisualContextSimulatedMargin() {
  return (
    <div className="absolute content-stretch flex flex-col h-[152px] items-start left-[20px] pt-[24px] right-[20px] top-[614px]" data-name="Delivery Map/Visual Context (Simulated):margin">
      <DeliveryMapVisualContextSimulated />
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="Container">
          <path d={svgPaths.p1a406200} fill="var(--fill-0, #591E00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ActionButtonButton() {
  return (
    <div className="bg-[#ff6b1a] content-stretch flex gap-[8px] h-[44px] items-center justify-center relative rounded-[9999px] shrink-0 w-full" data-name="Action Button → Button">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[44px] left-0 right-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0" data-name="Button:shadow" />
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#591e00] text-[18px] text-center whitespace-nowrap">
        <p className="leading-[27px]">Back to Home</p>
      </div>
      <Container18 />
    </div>
  );
}

function ActionButtonMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[20px] pt-[40px] right-[20px] top-[766px]" data-name="Action Button:margin">
      <ActionButtonButton />
    </div>
  );
}

function MainSuccessPageLayout() {
  return (
    <div className="h-[890px] max-w-[390px] overflow-clip relative shrink-0 w-full z-[2]" data-name="Main - Success Page Layout">
      <HeadlineConfirmationTextMargin />
      <div className="absolute bg-[rgba(255,107,26,0.1)] blur-[50px] right-[-96px] rounded-[9999px] size-[256px] top-[-96px]" data-name="Background Atmospheric Element" />
      <div className="absolute bg-[rgba(254,183,0,0.05)] blur-[50px] bottom-[-96px] left-[-96px] rounded-[9999px] size-[256px]" data-name="Overlay+Blur" />
      <SuccessAnimationIconAreaMargin />
      <OrderDetailsCard />
      <DeliveryMapVisualContextSimulatedMargin />
      <ActionButtonMargin />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[24px] text-center tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[32px]">BUNBITE</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
        <p className="leading-[20px]">Big Bite, Better Taste. Owned by Verafira</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[301.7px]" data-name="Container">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Support</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Receipt</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-center relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Share</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[12px] h-[24px] items-start relative shrink-0" data-name="Container">
      <Container23 />
      <Container24 />
      <Container25 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0" data-name="Margin">
      <Container22 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(226,191,178,0.5)] text-center whitespace-nowrap">
        <p className="leading-[18px]">© 2024 BunBite Premium. All rights reserved.</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0" data-name="Margin">
      <Container26 />
    </div>
  );
}

function FooterBranding() {
  return (
    <div className="bg-[#0e0e0e] relative shrink-0 w-full z-[1]" data-name="Footer Branding">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[8px] items-center px-[20px] py-[24px] relative size-full">
          <Container19 />
          <Margin />
          <Margin1 />
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccess() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(19, 19, 19) 0%, rgb(19, 19, 19) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Order Success">
      <MainSuccessPageLayout />
      <FooterBranding />
    </div>
  );
}