import svgPaths from "./svg-ietzyja49w";

function Container() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="Container">
          <path d={svgPaths.p3ffd6800} fill="var(--fill-0, #591E00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="9.33333" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333" width="9.33333">
        <g id="Container">
          <path d={svgPaths.pce77c00} fill="var(--fill-0, #591E00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff6b1a] drop-shadow-[0px_4px_10px_rgba(255,107,26,0.3)] h-[64px] relative rounded-[9999px] shrink-0 w-full" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center justify-center relative size-full">
        <Container />
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#591e00] text-[16px] text-center whitespace-nowrap">
          <p className="leading-[24px]">Order via WhatsApp</p>
        </div>
        <Container1 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[10px] text-[rgba(226,191,178,0.5)] tracking-[-0.5px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">SECURE CHECKOUT POWERED BY BUNBITE EXPRESS</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-center relative size-full">
        <Container3 />
      </div>
    </div>
  );
}

function FixedBottomCtaBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(19,19,19,0.9)] bottom-0 content-stretch flex flex-col gap-[8px] items-start left-0 max-w-[390px] pb-[16px] pt-[17px] px-[16px] right-0 z-[3]" data-name="Fixed Bottom CTA Bar">
      <div aria-hidden className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t inset-0 pointer-events-none" />
      <Button />
      <Container2 />
    </div>
  );
}

function Container4() {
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

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[6px] relative shrink-0" data-name="Button">
      <Container4 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[24px] tracking-[-1.2px] uppercase whitespace-nowrap">
        <p className="leading-[32px]">BUNBITE</p>
      </div>
    </div>
  );
}

function Container5() {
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

function Background() {
  return (
    <div className="absolute bg-[#ff6b1a] content-stretch flex flex-col items-center px-[6px] py-[2px] right-[-4.04px] rounded-[9999px] top-[-4px]" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#591e00] text-[10px] text-center whitespace-nowrap">
        <p className="leading-[15px]">2</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[6px] relative shrink-0" data-name="Button">
      <Container5 />
      <Background />
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(19,19,19,0.8)] h-[44px] relative shrink-0 w-full z-[2]" data-name="Header - TopAppBar">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] h-[44px] left-0 right-0 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-0" data-name="Header - TopAppBar:shadow" />
          <Button1 />
          <Heading />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[32px] tracking-[-0.64px] w-full">
        <p className="leading-[40px]">Complete Your Order</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] w-full">
        <p className="leading-[24px] mb-0">Almost there! Your premium bite is just a few</p>
        <p className="leading-[24px]">steps away.</p>
      </div>
    </div>
  );
}

function SectionHeadline() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Section - Headline">
      <Heading1 />
      <Container6 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[14px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="14" preserveAspectRatio="none" viewBox="0 0 20 14" width="20">
        <g id="Container">
          <path d={svgPaths.p3c6e2740} fill="var(--fill-0, #FF6B1A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Container8 />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ff6b1a] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[20px]">Delivery</p>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[rgba(255,107,26,0.1)] content-stretch flex flex-col items-center justify-center pl-[53.2px] pr-[53.21px] py-[18px] relative rounded-[12px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-2 border-[#ff6b1a] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Margin />
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[20.094px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="18" preserveAspectRatio="none" viewBox="0 0 20.0939 18" width="20.0939">
        <g id="Container">
          <path d={svgPaths.p209d4440} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin1() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] text-center tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[20px]">Pickup</p>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#201f1f] content-stretch flex flex-col items-center justify-center pl-[58.16px] pr-[58.15px] py-[18px] relative rounded-[12px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border-2 border-[#353534] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Margin1 />
      <Container11 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Button4 />
    </div>
  );
}

function OrderTypeSelection() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start pt-[2px] relative shrink-0 w-full" data-name="Order Type Selection">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">ORDER TYPE</p>
      </div>
      <Container7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-[rgba(226,191,178,0.5)] w-full">
          <p className="leading-[normal]">Full Name</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#1c1b1b] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[15px] pl-[41px] pr-[17px] pt-[14px] relative size-full">
          <Container14 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute bottom-[30%] content-stretch flex flex-col items-start left-[12px] top-[30%]" data-name="Container">
      <div className="relative shrink-0 size-[9.333px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="9.33333" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333" width="9.33333">
          <path d={svgPaths.p6d5e700} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input />
      <Container15 />
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-[rgba(226,191,178,0.5)] w-full">
          <p className="leading-[normal]">Phone Number</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#1c1b1b] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[15px] pl-[41px] pr-[17px] pt-[14px] relative size-full">
          <Container17 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bottom-[30%] content-stretch flex flex-col items-start left-[12px] top-[30%]" data-name="Container">
      <div className="relative shrink-0 size-[10.5px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="10.5" preserveAspectRatio="none" viewBox="0 0 10.5 10.5" width="10.5">
          <path d={svgPaths.p3d9b5d80} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input1 />
      <Container18 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Container16 />
    </div>
  );
}

function PersonalInfo() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start pt-[2px] relative shrink-0 w-full" data-name="Personal Info">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">PERSONAL DETAILS</p>
      </div>
      <Container12 />
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-[rgba(226,191,178,0.5)] w-full whitespace-pre-wrap">
          <p className="leading-[24px] mb-0">{`Enter your full street address, `}</p>
          <p className="leading-[24px]">apartment, or landmark...</p>
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="bg-[#1c1b1b] relative rounded-[12px] shrink-0 w-full" data-name="Textarea">
      <div className="flex flex-row justify-center overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[37px] pl-[41px] pr-[17px] pt-[13px] relative size-full">
          <Container20 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[6px] relative shrink-0 w-full" data-name="Container">
      <Textarea />
      <div className="absolute h-[11.667px] left-[14.33px] top-[20.17px] w-[9.333px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" height="11.6667" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667" width="9.33333">
          <path d={svgPaths.p3d8f00c0} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function AddressConditional() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start pt-[2px] relative shrink-0 w-full" data-name="Address (Conditional)">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">DELIVERY ADDRESS</p>
      </div>
      <Container19 />
    </div>
  );
}

function Image() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="image">
      <svg className="absolute block inset-0 size-full" fill="none" height="20" preserveAspectRatio="none" viewBox="0 0 20 20" width="20">
        <g id="image">
          <path d={svgPaths.p3b2c3a40} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-[#ffb596] mr-[-1px] relative rounded-[20px] shrink-0 size-[22px]" data-name="Input">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Image />
      </div>
      <div aria-hidden className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function Margin2() {
  return (
    <div className="mr-[-1px] relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[12px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Cash on Delivery</p>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[16px] relative shrink-0 w-[22px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 22 16" width="22">
        <g id="Container">
          <path d={svgPaths.p26835240} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin3() {
  return (
    <div className="flex-[1_0_0] min-w-[24.020000457763672px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[136.1px] relative size-full">
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="bg-[#2a2a2a] relative rounded-[12px] shrink-0 w-full" data-name="Label">
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pl-[16px] pr-[17px] py-[17px] relative size-full">
          <Input2 />
          <Margin2 />
          <Margin3 />
        </div>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pl-[12px] relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
          <p className="leading-[24px]">Credit Card (Soon)</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[16px] relative shrink-0 w-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 20 16" width="20">
        <g id="Container">
          <path d={svgPaths.p25774b00} fill="var(--fill-0, #E2BFB2)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin5() {
  return (
    <div className="flex-[1_0_0] min-w-[24.020000457763672px] relative" data-name="Margin">
      <div className="flex flex-col items-end min-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end min-w-[inherit] pl-[118.781px] relative size-full">
          <Container23 />
        </div>
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="bg-[#2a2a2a] opacity-60 relative rounded-[12px] shrink-0 w-full" data-name="Label">
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative size-full">
          <div className="bg-[#131313] relative rounded-[20px] shrink-0 size-[20px]" data-name="Input">
            <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[20px]" />
          </div>
          <Margin4 />
          <Margin5 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <Label1 />
    </div>
  );
}

function PaymentMethod() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start pt-[2px] relative shrink-0 w-full" data-name="Payment Method">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">PAYMENT METHOD</p>
      </div>
      <Container21 />
    </div>
  );
}

function Container24() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-[rgba(226,191,178,0.5)] w-full">
          <p className="leading-[normal]">No onions? Extra napkins? Let us know.</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-[#1c1b1b] relative rounded-[12px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center pb-[15px] pt-[14px] px-[17px] relative size-full">
          <Container24 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#5a4137] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function OrderNotes() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start pt-[2px] relative shrink-0 w-full" data-name="Order Notes">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">SPECIAL REQUESTS</p>
      </div>
      <Input3 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[24px] whitespace-nowrap">
          <p className="leading-[32px]">Summary</p>
        </div>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[14px] tracking-[0.7px] whitespace-nowrap">
          <p className="leading-[20px]">2 Items</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[#5a4137] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[13px] relative size-full">
        <Container25 />
        <Container26 />
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">1x The Inferno Bite Burger</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">$14.50</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">1x Truffle Fries (Large)</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">$8.00</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">Delivery Fee</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#e2bfb2] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">$2.50</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex h-[24px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Container28 />
        <Container31 />
        <Container34 />
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#e5e2e1] text-[24px] whitespace-nowrap">
          <p className="leading-[32px]">Total</p>
        </div>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-extrabold justify-center leading-[0] relative shrink-0 text-[#ffb596] text-[28px] whitespace-nowrap">
          <p className="leading-[32px]">$25.00</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden className="absolute border-[rgba(255,181,150,0.2)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pt-[13px] relative size-full">
        <Container37 />
        <Container38 />
      </div>
    </div>
  );
}

function OrderSummary() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(31,31,31,0.8)] relative rounded-[16px] shrink-0 w-full" data-name="Order Summary">
      <div aria-hidden className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[21px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Order Summary:shadow" />
        <HorizontalBorder />
        <Container27 />
        <HorizontalBorder1 />
      </div>
    </div>
  );
}

function CheckoutForm() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Checkout Form">
      <OrderTypeSelection />
      <PersonalInfo />
      <AddressConditional />
      <PaymentMethod />
      <OrderNotes />
      <OrderSummary />
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Main Content Canvas">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[128px] pt-[24px] px-[20px] relative size-full">
        <SectionHeadline />
        <CheckoutForm />
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="content-stretch drop-shadow-[0px_25px_25px_rgba(0,0,0,0.25)] flex flex-col isolate items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(19, 19, 19) 0%, rgb(19, 19, 19) 100%), linear-gradient(90deg, rgb(19, 19, 19) 0%, rgb(19, 19, 19) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Checkout Page">
      <FixedBottomCtaBar />
      <HeaderTopAppBar />
      <MainContentCanvas />
    </div>
  );
}