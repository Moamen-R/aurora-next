import Link from 'next/link'

export default function Footer(){
  return (
    <footer className="border-t border-line bg-[#fffdf9] text-[#5a4a40] text-[14px] pt-[70px] pb-10">
      <div className="container-site">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr] sm:grid-cols-2 grid-cols-1 gap-9">
          <div>
            <div className="flex items-center gap-[11px] mb-3">
              <div className="w-[30px] h-[30px] rounded-[9px] bg-gradient-to-br from-[#221612] to-[#3a2418] grid place-items-center text-[#e9c5a2] font-display text-[15px]">A</div>
              <div className="leading-tight">
                <div className="text-[15.5px] font-semibold tracking-[0.14em] uppercase text-ink">AURORA</div>
                <div className="text-[10.8px] tracking-[0.16em] uppercase text-muted2">Roasters</div>
              </div>
            </div>
            <p className="text-[#7a6558] max-w-[300px] leading-relaxed">
              Specialty coffee, roasted to order in Oakland, CA. Direct-trade. Q-graded. For coffee lovers.
            </p>
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[.08em] text-[#8b7465] mb-[14px]">Coffee</h5>
            <ul className="space-y-[10px]">
              <li><Link href="#coffee" className="hover:text-ink">Origin Collection</Link></li>
              <li><Link href="#">Limited nano-lots</Link></li>
              <li><Link href="#">Espresso</Link></li>
              <li><Link href="#">Gift</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[.08em] text-[#8b7465] mb-[14px]">Company</h5>
            <ul className="space-y-[10px]">
              <li><Link href="#process">Our process</Link></li>
              <li><Link href="#">Farm partners</Link></li>
              <li><Link href="#reviews">Reviews</Link></li>
              <li><Link href="#">Wholesale</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[13px] uppercase tracking-[.08em] text-[#8b7465] mb-[14px]">Support</h5>
            <ul className="space-y-[10px]">
              <li><Link href="#faq">FAQ</Link></li>
              <li><Link href="#">Brew guides</Link></li>
              <li><Link href="#">Shipping</Link></li>
              <li><Link href="mailto:hello@auroraroasters.co">hello@auroraroasters.co</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-wrap justify-between gap-3 text-[13px] text-[#8b7465]">
          <div>© 2026 AURORA Roasters • Oakland, CA</div>
          <div className="flex gap-5">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Instagram</Link>
            <Link href="#">TikTok</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
