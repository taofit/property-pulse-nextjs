import React from "react";
import "@/assets/styles/globals.css";

export const metadata = {
  title: "Property Pulse",
  description: "Property Pulse is a platform for buying and selling properties",
  keywords: "property, real estate, rental, buying, selling, properties",
};

export default function MainLayout({ children }) {
  return (
    <html>
      <body>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
