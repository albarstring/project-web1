import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-4 mt-10 text-center">
      <p>&copy; {new Date().getFullYear()} Krakatau Site. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
