'use client';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-4">
      <div>© {new Date().getFullYear()} MovieApp. All rights reserved.</div>
    </footer>
  );
}
