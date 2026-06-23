"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [pairCode, setPairCode] = useState("");
  const [pairedUser, setPairedUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setPairCode(data.user.pair_code);
          setPairedUser(data.user.paired_with);
        } else {
          router.push("/login");
        }
      });
  }, []);

  const handleGetar = async () => {
    if (!pairedUser) {
      alert("Lo belum pairing sama siapa-siapa!");
      return;
    }

    const res = await fetch("/api/getar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ to_user: pairedUser }),
    });

    if (res.ok) {
      alert("💕 GETARAN TERKIRIM! 💕");
    } else {
      alert("Gagal ngirim getaran :(");
    }
  };

  const handlePair = async () => {
    const code = prompt("Masukkan kode pairing pasangan lo:");
    if (!code) return;

    const res = await fetch("/api/pair", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ pair_code: code.toUpperCase() }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Berhasil pairing! 💕");
      window.location.reload();
    } else {
      alert(data.error);
    }
  };

  if (!user) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-red-200 p-6">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-pink-600">
          💕 Hi, {user.username}!
        </h1>

        <div className="mt-6 space-y-4">
          <div className="bg-pink-50 p-4 rounded-xl text-center">
            <p className="text-sm text-gray-600">Kode Pairing Lo:</p>
            <p className="text-2xl font-bold text-pink-600">{pairCode}</p>
            <p className="text-xs text-gray-400">
              Kasih kode ini ke pasangan lo buat pairing!
            </p>
          </div>

          {pairedUser ? (
            <div className="bg-green-50 p-4 rounded-xl text-center">
              <p className="text-green-600 font-semibold">
                💖 Lo udah pairing!
              </p>
            </div>
          ) : (
            <button
              onClick={handlePair}
              className="w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition"
            >
              🔗 Pairing dengan Pasangan
            </button>
          )}

          <button
            onClick={handleGetar}
            className="w-full bg-pink-500 text-white p-4 rounded-xl text-xl font-bold hover:bg-pink-600 transition transform hover:scale-105"
          >
            💓 GETAR!
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              router.push("/login");
            }}
            className="w-full bg-gray-200 text-gray-700 p-3 rounded-xl hover:bg-gray-300 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}