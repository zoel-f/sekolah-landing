"use client";

import { useState, useEffect, useRef, type MutableRefObject } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  School,
  GraduationCap,
  Users,
  UserCheck,
} from "lucide-react";
import { registrationSchema, type RegistrationFormValues } from "@/lib/schemas";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

const JURUSAN_OPTIONS = [
  "IPA (Ilmu Pengetahuan Alam)",
  "IPS (Ilmu Pengetahuan Sosial)",
  "Bahasa",
  "TKJ (Teknik Komputer & Jaringan)",
  "Multimedia",
];

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export function RegistrationModal({ open, onClose }: RegistrationModalProps) {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const firstFieldRef: MutableRefObject<HTMLInputElement | null> = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onBlur",
  });

  // Scroll lock + focus management
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus first field
    const t = setTimeout(() => {
      firstFieldRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [open]);

  // Reset state when modal closes
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setSubmitState({ status: "idle" });
        reset();
      }, 200);
      return () => clearTimeout(t);
    }
  }, [open, reset]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const onSubmit = async (data: RegistrationFormValues) => {
    setSubmitState({ status: "submitting" });
    try {
      const { error } = await supabase.from("registrations").insert({
        nama_lengkap: data.nama_lengkap.trim(),
        email: data.email.trim().toLowerCase(),
        no_hp: data.no_hp.trim(),
        tanggal_lahir: data.tanggal_lahir,
        jenis_kelamin: data.jenis_kelamin,
        alamat: data.alamat.trim(),
        asal_sekolah: data.asal_sekolah.trim(),
        jurusan: data.jurusan,
        nama_ortu: data.nama_ortu.trim(),
        no_hp_ortu: data.no_hp_ortu.trim(),
      });

      if (error) {
        setSubmitState({
          status: "error",
          message: error.message || "Gagal mengirim pendaftaran. Silakan coba lagi.",
        });
        return;
      }

      setSubmitState({ status: "success" });
    } catch (err) {
      setSubmitState({
        status: "error",
        message:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan tak terduga. Silakan coba lagi.",
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1F2937] bg-[#0c0c0c] shadow-2xl animate-fade-in-up scrollbar-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Tutup form pendaftaran"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {submitState.status === "success" ? (
          <SuccessState onClose={onClose} />
        ) : (
          <>
            <div className="px-6 sm:px-8 pt-8 pb-4 border-b border-[#1F2937]">
              <h2
                id="modal-title"
                className="text-2xl sm:text-3xl font-bold text-white"
              >
                Pendaftaran Siswa Baru
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Lengkapi formulir di bawah ini. Tim kami akan menghubungi Anda
                dalam 1-2 hari kerja.
              </p>
            </div>

            {submitState.status === "error" && (
              <div
                role="alert"
                className="mx-6 sm:mx-8 mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
              >
                <AlertCircle
                  className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-red-200">{submitState.message}</p>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="px-6 sm:px-8 py-6 space-y-5"
            >
              {/* Section 1: Data Pribadi */}
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                  Data Pribadi
                </legend>
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    label="Nama Lengkap"
                    error={errors.nama_lengkap?.message}
                    required
                  >
                    <div className="relative">
                      <User
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder="Nama lengkap Anda"
                        className={inputCls(!!errors.nama_lengkap)}
                        aria-invalid={!!errors.nama_lengkap}
                        {...register("nama_lengkap", {
                          onChange: () => undefined,
                        })}
                        ref={(el) => {
                          firstFieldRef.current = el;
                        }}
                      />
                    </div>
                  </FormField>

                  <FormField label="Email" error={errors.email?.message} required>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        autoComplete="email"
                        placeholder="nama@email.com"
                        className={inputCls(!!errors.email)}
                        aria-invalid={!!errors.email}
                        {...register("email")}
                      />
                    </div>
                  </FormField>

                  <FormField label="No HP / WhatsApp" error={errors.no_hp?.message} required>
                    <div className="relative">
                      <Phone
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        autoComplete="tel"
                        placeholder="08xxxxxxxxxx"
                        className={inputCls(!!errors.no_hp)}
                        aria-invalid={!!errors.no_hp}
                        {...register("no_hp")}
                      />
                    </div>
                  </FormField>

                  <FormField
                    label="Tanggal Lahir"
                    error={errors.tanggal_lahir?.message}
                    required
                  >
                    <div className="relative">
                      <Calendar
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="date"
                        autoComplete="bday"
                        className={inputCls(!!errors.tanggal_lahir)}
                        aria-invalid={!!errors.tanggal_lahir}
                        {...register("tanggal_lahir")}
                      />
                    </div>
                  </FormField>

                  <FormField
                    label="Jenis Kelamin"
                    error={errors.jenis_kelamin?.message}
                    required
                    full
                  >
                    <div className="grid grid-cols-2 gap-3">
                      {(["L", "P"] as const).map((val) => (
                        <label
                          key={val}
                          className="flex items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#0A0A0A] px-4 py-3 text-sm text-white cursor-pointer hover:border-emerald-500/40 has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-500/10 transition-colors"
                        >
                          <input
                            type="radio"
                            value={val}
                            className="sr-only"
                            {...register("jenis_kelamin")}
                          />
                          <span className="font-medium">
                            {val === "L" ? "Laki-laki" : "Perempuan"}
                          </span>
                        </label>
                      ))}
                    </div>
                  </FormField>

                  <FormField
                    label="Alamat Lengkap"
                    error={errors.alamat?.message}
                    required
                    full
                  >
                    <div className="relative">
                      <MapPin
                        className="absolute left-3 top-3 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <textarea
                        rows={2}
                        placeholder="Jl. ..., RT/RW, Kelurahan, Kecamatan, Kota"
                        className={cn(inputCls(!!errors.alamat), "pl-9 py-2.5 resize-none")}
                        aria-invalid={!!errors.alamat}
                        {...register("alamat")}
                      />
                    </div>
                  </FormField>
                </div>
              </fieldset>

              {/* Section 2: Pendidikan */}
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                  Pendidikan
                </legend>
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    label="Asal Sekolah"
                    error={errors.asal_sekolah?.message}
                    required
                  >
                    <div className="relative">
                      <School
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        placeholder="SMP / MTs asal"
                        className={inputCls(!!errors.asal_sekolah)}
                        aria-invalid={!!errors.asal_sekolah}
                        {...register("asal_sekolah")}
                      />
                    </div>
                  </FormField>

                  <FormField
                    label="Jurusan"
                    error={errors.jurusan?.message}
                    required
                  >
                    <div className="relative">
                      <GraduationCap
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <select
                        className={cn(
                          inputCls(!!errors.jurusan),
                          "appearance-none pr-9 cursor-pointer"
                        )}
                        aria-invalid={!!errors.jurusan}
                        defaultValue=""
                        {...register("jurusan")}
                      >
                        <option value="" disabled>
                          Pilih jurusan
                        </option>
                        {JURUSAN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </FormField>
                </div>
              </fieldset>

              {/* Section 3: Data Orang Tua */}
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                  Data Orang Tua / Wali
                </legend>
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    label="Nama Orang Tua / Wali"
                    error={errors.nama_ortu?.message}
                    required
                  >
                    <div className="relative">
                      <Users
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        placeholder="Nama lengkap"
                        className={inputCls(!!errors.nama_ortu)}
                        aria-invalid={!!errors.nama_ortu}
                        {...register("nama_ortu")}
                      />
                    </div>
                  </FormField>

                  <FormField
                    label="No HP Orang Tua / Wali"
                    error={errors.no_hp_ortu?.message}
                    required
                  >
                    <div className="relative">
                      <UserCheck
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="tel"
                        placeholder="08xxxxxxxxxx"
                        className={inputCls(!!errors.no_hp_ortu)}
                        aria-invalid={!!errors.no_hp_ortu}
                        {...register("no_hp_ortu")}
                      />
                    </div>
                  </FormField>
                </div>
              </fieldset>

              <div className="pt-2 flex flex-col-reverse sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#1F2937] bg-transparent px-6 py-3 text-sm font-semibold text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Mengirim...
                    </>
                  ) : (
                    "Kirim Pendaftaran"
                  )}
                </button>
              </div>

              <p className="text-xs text-zinc-500 text-center pt-1">
                Dengan mengirim formulir ini, Anda menyetujui pemrosesan data
                untuk keperluan pendaftaran.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:outline-none focus:ring-1",
    hasError
      ? "border-red-500/50 focus:border-red-500 focus:ring-red-500"
      : "border-[#1F2937] focus:border-emerald-500 focus:ring-emerald-500",
    "pl-9"
  );
}

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  full?: boolean;
  children: React.ReactNode;
}

function FormField({ label, error, required, full, children }: FormFieldProps) {
  return (
    <div className={cn(full && "sm:col-span-2")}>
      <label className="block text-sm font-medium text-zinc-200 mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-1" aria-label="wajib diisi">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState({ onClose }: { onClose: () => void }) {
  return (
    <div className="px-6 sm:px-8 py-12 text-center">
      <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30">
        <CheckCircle2 className="h-8 w-8 text-emerald-400" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-white">
        Pendaftaran Berhasil!
      </h2>
      <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-md mx-auto leading-relaxed">
        Terima kasih telah mendaftar. Tim kami akan menghubungi Anda dalam
        <span className="text-emerald-300 font-semibold"> 1-2 hari kerja </span>
        untuk proses selanjutnya.
      </p>
      <div className="mt-8">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-emerald-400 active:scale-95"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
