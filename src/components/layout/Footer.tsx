import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-gray-50 border-t mt-auto">
            <div className="container mx-auto px-4 md:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <div className="flex gap-4 mb-4 md:mb-0">
                        <span>© 2025 WeddingHall, Inc.</span>
                        <Link href="#" className="hover:underline">Privacy</Link>
                        <Link href="#" className="hover:underline">Terms</Link>
                        <Link href="#" className="hover:underline">Sitemap</Link>
                    </div>
                    <div className="flex gap-4">
                        {/* Social icons or language selector could go here */}
                        <span>English (US)</span>
                        <span>$ USD</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
