import Image from "next/image";

const apps = [
  ["CRM", "/images/odoo-apps/crm.svg"],
  ["Sales", "/images/odoo-apps/sales.svg"],
  ["Accounting", "/images/odoo-apps/accounting.svg"],
  ["Inventory", "/images/odoo-apps/inventory.svg"],
  ["Manufacturing", "/images/odoo-apps/manufacturing.svg"],
  ["Projects", "/images/odoo-apps/projects.svg"],
  ["eCommerce", "/images/odoo-apps/ecommerce.svg"],
  ["Employees", "/images/odoo-apps/employees.svg"],
] as const;

export default function OdooUserEcosystem() {
  return (
    <section className="overflow-hidden bg-white px-6 py-20 sm:py-24">
      <div className="relative mx-auto min-h-[520px] max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#17111a] px-6 py-16 text-white shadow-[0_35px_100px_rgba(54,31,50,0.24)] sm:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(113,75,103,0.52),transparent_28%),radial-gradient(circle_at_10%_15%,rgba(0,160,157,0.20),transparent_24%),radial-gradient(circle_at_92%_84%,rgba(245,165,60,0.18),transparent_25%)]" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/15 sm:h-[500px] sm:w-[500px]" />
        <div className="absolute left-1/2 top-1/2 h-[285px] w-[285px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-[330px] sm:w-[330px]" />

        <div className="relative z-10 mx-auto flex min-h-[390px] max-w-2xl items-center justify-center text-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-[#a7f3d0]">One connected business suite</p>
            <h2 className="mt-5 text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.12] tracking-[-0.04em]">Join 28 million happy users</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">who grow their business with Odoo</p>
          </div>
        </div>

        <div className="relative z-20 mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:absolute lg:inset-0 lg:mt-0 lg:block">
          {apps.map(([name, src], index) => (
            <div
              key={name}
              className={`flex items-center gap-3 rounded-2xl border border-white/15 bg-white/95 px-4 py-3 text-slate-900 shadow-xl backdrop-blur lg:absolute ${[
                "lg:left-[7%] lg:top-[15%]",
                "lg:right-[8%] lg:top-[13%]",
                "lg:left-[3%] lg:top-[44%]",
                "lg:right-[4%] lg:top-[43%]",
                "lg:bottom-[13%] lg:left-[9%]",
                "lg:bottom-[11%] lg:right-[10%]",
                "lg:left-[29%] lg:top-[7%]",
                "lg:bottom-[5%] lg:left-[42%]",
              ][index]}`}
            >
              <Image src={src} alt="" width={42} height={42} className="h-10 w-10 rounded-xl" />
              <span className="text-sm font-extrabold">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
