import Link from "next/link";

const TopBar = () => {
    return (
        <header className="max-w-7xl absolute inset-x-0 top-0 z-50 mx-auto px-6 py-4">
            <Link
                href="/"
                className="inline-block text-2xl font-black tracking-[-0.06em]"
            >
                Emmanuel<span className="text-primary">.</span>
            </Link>
        </header>
    );
};

export default TopBar;