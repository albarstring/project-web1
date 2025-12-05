import React from "react";

const Navbar = () => {
  return (
    <div class="bg-blue-600">
    <div class="container mx-auto px-20 py-4 flex justify-between items-center">
        <h1 class="text-white text-xl font-bold">Krakatau Site</h1>
  
        <nav class="text-white flex gap-6">
            <a href="#" className="hover:underline">Home</a>
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Kontak</a>
        </nav>
    </div>
  </div>
  
  );
};

export default Navbar;
