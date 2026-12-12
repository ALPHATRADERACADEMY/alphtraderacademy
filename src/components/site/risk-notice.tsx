import { ShieldAlert } from "lucide-react";

/** Honest risk statement shown wherever the course or trading is promoted. */
export function RiskNotice({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="هشدار ریسک"
      className={`rounded-lg border border-gold-deep/40 bg-accent p-5 text-accent-foreground sm:p-6 ${className}`}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-1 size-6 shrink-0 text-gold-deep" aria-hidden="true" />
        <div className="min-w-0">
          <h2 className="text-base font-extrabold">ترید با ریسک همراه است</h2>
          <p className="mt-2 text-sm leading-8">
            ترید و بازار ارزهای دیجیتال با ریسک از دست رفتن بخشی یا تمام سرمایه همراه است. هیچ دوره
            آموزشی، از جمله دوره‌های Alpha Trader Academy، نمی‌تواند سود، درآمد یا ثروتمند شدن را
            تضمین کند. آموزش فقط دانش و مهارت شما را بالا می‌برد و نتیجه هر فرد به تمرین، مدیریت
            ریسک و شرایط بازار بستگی دارد. تنها با پولی وارد بازار شوید که از دست دادن آن زندگی شما
            را به مشکل نمی‌اندازد.
          </p>
        </div>
      </div>
    </aside>
  );
}
