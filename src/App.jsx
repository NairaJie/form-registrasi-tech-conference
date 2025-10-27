import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function TechConferenceForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const validatePassword = (value) => {
    const minLength = value.length >= 8;
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*]/.test(value);
    return minLength && hasNumber && hasSymbol;
  };

  const onSubmit = (data) => {
    console.log("Data Registrasi:", data);
    setIsSubmitted(true);
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Tech Conference Registration
        </h2>

        {isSubmitted && (
          <p className="text-green-600 font-semibold mb-4 text-center bg-green-50 py-2 rounded-lg border border-green-300">
            Registrasi Berhasil! 🎉
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {/* Input field reusable style */}
          {/** Nama Lengkap */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              {...register("fullName", { required: "Nama lengkap wajib diisi" })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="Masukkan nama lengkapmu"
            />
            {errors.fullName && (
              <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Username */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              {...register("username", {
                required: "Username wajib diisi",
                minLength: { value: 6, message: "Minimal 6 karakter" },
                maxLength: { value: 20, message: "Maksimal 20 karakter" },
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="Contoh: nailah27"
            />
            {errors.username && (
              <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email wajib diisi",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format email tidak valid",
                },
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="nama@email.com"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              {...register("password", {
                required: "Password wajib diisi",
                validate: (value) =>
                  validatePassword(value) ||
                  "Harus 8+ karakter, ada angka & simbol",
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="********"
            />
            {errors.password && (
              <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Umur */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Umur</label>
            <input
              type="number"
              {...register("age", {
                required: "Umur wajib diisi",
                min: { value: 18, message: "Minimal 18 tahun" },
                max: { value: 100, message: "Maksimal 100 tahun" },
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="Contoh: 22"
            />
            {errors.age && (
              <p className="text-red-600 text-sm mt-1">{errors.age.message}</p>
            )}
          </div>

          {/* Tipe Tiket */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Tipe Tiket</label>
            <select
              {...register("ticketType", {
                required: "Pilih tipe tiket",
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition bg-white"
            >
              <option value="">-- Pilih Tipe Tiket --</option>
              <option value="General Access">General Access</option>
              <option value="VIP">VIP</option>
              <option value="Student">Student</option>
            </select>
            {errors.ticketType && (
              <p className="text-red-600 text-sm mt-1">{errors.ticketType.message}</p>
            )}
          </div>

          {/* Website (opsional) */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Situs Web Pribadi (Opsional)
            </label>
            <input
              type="url"
              {...register("websiteUrl", {
                pattern: {
                  value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
                  message: "Format URL tidak valid",
                },
              })}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none p-2 rounded-lg transition"
              placeholder="https://contoh.com"
            />
            {errors.websiteUrl && (
              <p className="text-red-600 text-sm mt-1">{errors.websiteUrl.message}</p>
            )}
          </div>

          {/* Persetujuan */}
          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              {...register("agreeToTerms", {
                required: "Wajib menyetujui syarat & ketentuan",
              })}
              className="mt-1"
            />
            <label className="text-gray-700">
              Saya setuju dengan{" "}
              <span className="text-blue-600 hover:underline cursor-pointer">
                syarat & ketentuan
              </span>
            </label>
          </div>
          {errors.agreeToTerms && (
            <p className="text-red-600 text-sm mt-1">
              {errors.agreeToTerms.message}
            </p>
          )}

          {/* Tombol Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md"
          >
            Daftar
          </button>
        </form>
      </div>
    </div>
  );
}
