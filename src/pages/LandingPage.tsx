"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Bottle, ShoppingBag, Recycle } from 'lucide-react';
import { MadeWithDyad } from "@/components/made-with-dyad";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-100 to-white py-20 md:py-32 text-center flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-green-800 mb-4 max-w-4xl leading-tight">
          Mulai Hidup Minim Sampah Hari Ini
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
          Temukan cara sederhana untuk mengurangi jejak karbon Anda dan berkontribusi pada planet yang lebih sehat.
        </p>
        <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300">
          Pelajari Langkah Pertama
        </Button>
      </section>

      {/* Bagian Edukasi (Apa & Mengapa) */}
      <section className="py-16 md:py-24 bg-white px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-8">
            Mengapa Sustainability Penting?
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Leaf className="w-16 h-16 text-green-600 flex-shrink-0" />
            <p className="text-lg text-gray-700 leading-relaxed text-left md:text-center">
              Gaya hidup minim sampah (zero waste) adalah pendekatan untuk mengurangi jumlah sampah yang kita hasilkan. Dengan meminimalkan limbah, kita mengurangi polusi, menghemat sumber daya alam, dan melindungi ekosistem. Ini adalah langkah krusial menuju masa depan yang lebih berkelanjutan bagi bumi dan generasi mendatang.
            </p>
          </div>
        </div>
      </section>

      {/* Bagian Tips Sederhana (Cara) */}
      <section className="py-16 md:py-24 bg-green-50 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-12">
            3 Langkah Mudah untuk Memulai
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
              <CardHeader className="p-0 mb-4">
                <Bottle className="w-12 h-12 text-green-600 mb-2" />
                <CardTitle className="text-xl font-semibold text-green-800">
                  Kurangi Plastik Sekali Pakai
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-600">
                Bawa botol minum, tas belanja, dan wadah makanan sendiri.
              </CardContent>
            </Card>
            <Card className="p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
              <CardHeader className="p-0 mb-4">
                <ShoppingBag className="w-12 h-12 text-green-600 mb-2" />
                <CardTitle className="text-xl font-semibold text-green-800">
                  Gunakan Barang yang Bisa Dipakai Ulang
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-600">
                Pilih produk yang tahan lama dan dapat digunakan berulang kali.
              </CardContent>
            </Card>
            <Card className="p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
              <CardHeader className="p-0 mb-4">
                <Recycle className="w-12 h-12 text-green-600 mb-2" />
                <CardTitle className="text-xl font-semibold text-green-800">
                  Pisahkan Sampah Organik
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 text-gray-600">
                Komposkan sisa makanan dan limbah kebun untuk mengurangi TPA.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bagian CTA Akhir (Newsletter) */}
      <section className="py-16 md:py-24 bg-white px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-8">
            Gabung Gerakan Kami
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Dapatkan tips mingguan dan berita seputar gaya hidup berkelanjutan langsung ke email Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Input
              type="email"
              placeholder="Masukkan email Anda"
              className="max-w-sm w-full p-3 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-gray-700"
            />
            <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md shadow-md transition-all duration-300">
              Daftar Sekarang
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-800 text-white text-center text-sm">
        <p>&copy; 2024 Hidup Minim Sampah. Semua Hak Dilindungi.</p>
        <MadeWithDyad />
      </footer>
    </div>
  );
};

export default LandingPage;