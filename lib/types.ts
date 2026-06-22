export type RegistrationStatus = "pending" | "reviewed" | "accepted" | "rejected";
export type JenisKelamin = "L" | "P";

export interface Registration {
  id: string;
  created_at: string;
  nama_lengkap: string;
  email: string;
  no_hp: string;
  tanggal_lahir: string;
  jenis_kelamin: JenisKelamin;
  alamat: string;
  asal_sekolah: string;
  jurusan: string;
  nama_ortu: string;
  no_hp_ortu: string;
  status: RegistrationStatus;
}

export type RegistrationInsert = Omit<Registration, "id" | "created_at" | "status">;
