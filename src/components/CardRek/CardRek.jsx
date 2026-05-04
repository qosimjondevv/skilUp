import illustration from "../../assets/images/hero-illustration.png";
export function CardRek() {
  return (
    <div className="container py-6">
      <div className="bg-[#E6F4FE] border-1 border-[#0090FF] rounded-xl flex items-center overflow-hidden ">
        {/* Chap — Illustration */}
        <div className="w-[480px] h-[310px]  flex items-center justify-center">
          <img
            src={illustration}
            alt="hero illustration"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-10 py-7">
          <h1 className="text-[28px] font-700  leading-snug mb-2">
            SkillUp - Premium maqolalar, eng foydali <br />
            kurslar va foydali mentorship
          </h1>
          <p className="text-[14px] text-[#717171] leading-relaxed mb-5">
            Dasturlash sohasining olamiga birinchi qo'ygan qadamlaringizni biz
            bilan hozirgi eng aktual va zamonaviy bo'lgan yo'nalishlarni
            o'rganishdan boshlang.
          </p>
          <div className="flex items-center gap-3">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white 
            text-sm font-semibold px-5 py-2 rounded-md cursor-pointer"
            >
              Ko'proq ko'rish
            </button>
            <button
              className="border border-slate-300 text-slate-700 hover:bg-[#EDEDED] 
            text-sm font-medium px-5 py-2 rounded-md cursor-pointer"
            >
              Ro'yxatdan o'tish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
