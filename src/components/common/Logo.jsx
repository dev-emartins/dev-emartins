import { Link } from "react-router-dom";

export function Logo() {
    return (
        <Link to="/">
            <svg
                className="w-16 md:w-20"
                viewBox="0 0 61 24"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {/* D + base do E */}
                <path d="M15 21H2V3h12c4 0 6 3 6 7v11h23" />
                {/* topo do E + M */}
                <path d="M25 3h14l10 16 10-16v18" />
                {/* meio do E */}
                <path d="M25 12h12" />
            </svg>
        </Link>
    );
}