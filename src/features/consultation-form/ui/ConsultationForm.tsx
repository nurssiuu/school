import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/shared/ui/Button/Button";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/cn";

const formSchema = z.object({
    fullname: z.string().min(2, "Введите ФИО"),
    level: z.string().min(1, "Выберите уровень"),
    format: z.string().min(1, "Выберите формат"),
    telegram: z.string().min(1, "Введите ник в Telegram"),
    phone: z.string().min(9, "Введите корректный номер"),
    consent: z.boolean().refine((val) => val === true, "Необходимо согласие"),
});

type FormValues = z.infer<typeof formSchema>;

export function ConsultationForm({ onSuccess }: { onSuccess?: () => void }) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            consent: true,
            level: "",
            format: "",
            phone: "+996 ",
        },
    });

    const onSubmit = async (data: FormValues) => {
        // Mock submission
        console.log("Form data:", data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        alert("Заявка отправлена! Мы свяжемся с вами в ближайшее время.");
        onSuccess?.();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-4 text-white">
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E6C35C]">
                        Как вас зовут
                    </label>
                    <input
                        {...register("fullname")}
                        placeholder="ФИО *"
                        className={cn(
                            "w-full bg-transparent border-b border-white/10 py-3 text-sm focus:outline-none focus:border-[#E6C35C] transition-colors placeholder:text-white/20",
                            errors.fullname && "border-red-500"
                        )}
                    />
                    {errors.fullname && (
                        <p className="text-[10px] text-red-500 font-bold uppercase mt-1">{errors.fullname.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E6C35C]">
                        Ваш уровень языка
                    </label>
                    <SelectPrimitive.Root
                        onValueChange={(val) => setValue("level", val)}
                    >
                        <SelectPrimitive.Trigger
                            className={cn(
                                "flex w-full items-center justify-between border-b border-white/10 py-3 text-sm focus:outline-none transition-colors",
                                !watch("level") && "text-white/20"
                            )}
                        >
                            <SelectPrimitive.Value placeholder="Выберите вариант *" />
                            <SelectPrimitive.Icon>
                                <ChevronDown className="h-4 w-4 opacity-30" />
                            </SelectPrimitive.Icon>
                        </SelectPrimitive.Trigger>
                        <SelectPrimitive.Portal>
                            <SelectPrimitive.Content className="z-[100] min-w-32 overflow-hidden rounded-2xl border border-white/10 bg-[#000819] text-white shadow-2xl">
                                <SelectPrimitive.Viewport className="p-2">
                                    {["С нуля", "HSK 1", "HSK 2", "HSK 3", "HSK 4+"].map((l) => (
                                        <SelectPrimitive.Item
                                            key={l}
                                            value={l}
                                            className="relative flex w-full cursor-default select-none items-center rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:bg-white/5 focus:text-[#E6C35C]"
                                        >
                                            <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
                                                <SelectPrimitive.ItemIndicator>
                                                    <Check className="h-4 w-4" />
                                                </SelectPrimitive.ItemIndicator>
                                            </span>
                                            <SelectPrimitive.ItemText>{l}</SelectPrimitive.ItemText>
                                        </SelectPrimitive.Item>
                                    ))}
                                </SelectPrimitive.Viewport>
                            </SelectPrimitive.Content>
                        </SelectPrimitive.Portal>
                    </SelectPrimitive.Root>
                    {errors.level && (
                        <p className="text-[10px] text-red-500 font-bold uppercase mt-1">{errors.level.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E6C35C]">
                        Желаемый формат
                    </label>
                    <SelectPrimitive.Root
                        onValueChange={(val) => setValue("format", val)}
                    >
                        <SelectPrimitive.Trigger
                            className={cn(
                                "flex w-full items-center justify-between border-b border-white/10 py-3 text-sm focus:outline-none transition-colors",
                                !watch("format") && "text-white/20"
                            )}
                        >
                            <SelectPrimitive.Value placeholder="Выберите вариант *" />
                            <SelectPrimitive.Icon>
                                <ChevronDown className="h-4 w-4 opacity-30" />
                            </SelectPrimitive.Icon>
                        </SelectPrimitive.Trigger>
                        <SelectPrimitive.Portal>
                            <SelectPrimitive.Content className="z-[100] min-w-32 overflow-hidden rounded-2xl border border-white/10 bg-[#000819] text-white shadow-2xl">
                                <SelectPrimitive.Viewport className="p-2">
                                    {["Индивидуально", "В паре", "В группе"].map((f) => (
                                        <SelectPrimitive.Item
                                            key={f}
                                            value={f}
                                            className="relative flex w-full cursor-default select-none items-center rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:bg-white/5 focus:text-[#E6C35C]"
                                        >
                                            <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
                                                <SelectPrimitive.ItemIndicator>
                                                    <Check className="h-4 w-4" />
                                                </SelectPrimitive.ItemIndicator>
                                            </span>
                                            <SelectPrimitive.ItemText>{f}</SelectPrimitive.ItemText>
                                        </SelectPrimitive.Item>
                                    ))}
                                </SelectPrimitive.Viewport>
                            </SelectPrimitive.Content>
                        </SelectPrimitive.Portal>
                    </SelectPrimitive.Root>
                    {errors.format && (
                        <p className="text-[10px] text-red-500 font-bold uppercase mt-1">{errors.format.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E6C35C]">
                        Telegram / WhatsApp
                    </label>
                    <input
                        {...register("telegram")}
                        placeholder="@username или номер"
                        className={cn(
                            "w-full bg-transparent border-b border-white/10 py-3 text-sm focus:outline-none focus:border-[#E6C35C] transition-colors placeholder:text-white/20",
                            errors.telegram && "border-red-500"
                        )}
                    />
                    {errors.telegram && (
                        <p className="text-[10px] text-red-500 font-bold uppercase mt-1">{errors.telegram.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E6C35C]">
                        Номер для связи
                    </label>
                    <div className="flex items-center gap-3 border-b border-white/10 py-3">
                        <div className="flex items-center gap-2 pr-3 border-r border-white/5">
                            <svg className="w-5 h-3.5" viewBox="0 0 600 400">
                                <rect width="600" height="400" fill="#E30A17" />
                                <circle cx="300" cy="200" r="120" fill="#FFD700" />
                                <circle cx="300" cy="200" r="80" fill="#E30A17" />
                            </svg>
                            <span className="text-sm font-bold text-white/40">+996</span>
                        </div>
                        <input
                            {...register("phone")}
                            className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-white/20"
                            placeholder="000 000 000"
                            onChange={(e) => {
                                let val = e.target.value.replace(/\D/g, "");
                                if (val.startsWith("996")) val = val.slice(3);
                                setValue("phone", val);
                            }}
                        />
                    </div>
                    {errors.phone && (
                        <p className="text-[10px] text-red-500 font-bold uppercase mt-1">{errors.phone.message}</p>
                    )}
                </div>
            </div>

            <div className="flex items-start space-x-3 pt-2">
                <CheckboxPrimitive.Root
                    id="consent"
                    checked={watch("consent")}
                    onCheckedChange={(checked) => setValue("consent", !!checked)}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/5 ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#E6C35C] data-[state=checked]:border-[#E6C35C] data-[state=checked]:text-[#010C24]"
                >
                    <CheckboxPrimitive.Indicator>
                        <Check className="h-4 w-4" />
                    </CheckboxPrimitive.Indicator>
                </CheckboxPrimitive.Root>
                <label
                    htmlFor="consent"
                    className="text-[10px] leading-4 text-white/40 cursor-pointer select-none"
                >
                    Я даю согласие на{" "}
                    <a href="#" className="underline hover:text-[#E6C35C]">
                        обработку персональных данных
                    </a>
                </label>
            </div>

            <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-16 bg-gradient-to-r from-[#E6C35C] to-[#C5A55C] text-[#010C24] py-6 rounded-2xl text-lg font-black shadow-xl shadow-yellow-500/10 transition-all active:scale-[0.98] border-none"
            >
                {isSubmitting ? "Отправка..." : "Получить консультацию"}
            </Button>
        </form>
    );
}
