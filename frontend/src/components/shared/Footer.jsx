import React from "react";

function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-6 py-10 text-center">
        <h2 className="text-xl font-bold">
          Career<span className="text-primary">Sakha</span>
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Your Career. Your Sakha.
        </p>

        <div className="my-6 border-t" />

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} CareerSakha. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;