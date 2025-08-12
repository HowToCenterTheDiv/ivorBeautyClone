import './PromoMarquee.css';

export default function PromoMarquee() {
  return (
    <div className="relative overflow-hidden bg-[#4f19a1] text-white font-semibold py-1">
      <div className="flex w-[1000px] promo-marquee text-[0.9rem] gap-10">
        <span className="whitespace-nowrap pr-8">
          🔥 50% OFF today — Free shipping — Limited stock —
        </span>
        <span className="whitespace-nowrap pr-8">
        Free eyeliner with every oreder     .
        </span>
        <span className="whitespace-nowrap pr-8">
          Reusbale eyelashed      .
        </span>
         <span className="whitespace-nowrap pr-8">
          100% vegan and cruelty-free     .
        </span>
         <span className="whitespace-nowrap pr-8">
          🔥 50% OFF today — Free shipping — Limited stock     .
        </span>
         <span className="whitespace-nowrap pr-8">
          🔥 50% OFF today — Free shipping — Limited stock      .
        </span>
      </div>
    </div>
  );
}
