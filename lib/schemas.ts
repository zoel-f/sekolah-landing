import { z } from "zod";

export const registrationSchema = z.object({
  nama_lengkap: z
    .string()
    .min(3, "Nama lengkap minimal 3 karakter")
    .max(100, "Nama lengkap maksimal 100 karakter")
    .regex(/^[a-zA-Z\s'.]+$/, "Nama hanya boleh berisi huruf, spasi, titik, dan apostrof"),
  email: z
    .string()
    .min(1, "Email wajib diisi")
    .email("Format email tidak valid"),
  no_hp: z
    .string()
    .min(10, "No HP minimal 10 digit")
    .max(15, "No HP maksimal 15 digit")
    .regex(/^[0-9+\-\s]+$/, "No HP hanya boleh berisi angka, +, -, dan spasi"),
  tanggal_lahir: z
    .string()
    .min(1, "Tanggal lahir wajib diisi")
    .refine((val) => {
      const date = new Date(val);
      const now = new Date();
      const minAge = new Date(now.getFullYear() - 10, now.getMonth(), now.getDate());
      const maxAge = new Date(now.getFullYear() - 30, now.getMonth(), now.getDate());
      return date <= minAge && date >= maxAge;
    }, "Tanggal lahir harus 10-30 tahun yang lalu"),
  jenis_kelamin: z.enum(["L", "P"], {
    errorMap: () => ({ message: "Pilih jenis kelamin" }),
  }),
  alamat: z
    .string()
    .min(10, "Alamat minimal 10 karakter")
    .max(500, "Alamat maksimal 500 karakter"),
  asal_sekolah: z
    .string()
    .min(3, "Asal sekolah minimal 3 karakter")
    .max(100, "Asal sekolah maksimal 100 karakter"),
  jurusan: z
    .string()
    .min(1, "Jurusan wajib dipilih"),
  nama_ortu: z
    .string()
    .min(3, "Nama orang tua minimal 3 karakter")
    .max(100, "Nama orang tua maksimal 100 karakter"),
  no_hp_ortu: z
    .string()
    .min(10, "No HP orang tua minimal 10 digit")
    .max(15, "No HP orang tua maksimal 15 digit")
    .regex(/^[0-9+\-\s]+$/, "No HP hanya boleh berisi angka, +, -, dan spasi"),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
