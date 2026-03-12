import { Star } from "lucide-react";
export const LineUpStatus = ({ status }) => {
    switch (status) {
        case 'won':
            return <>
                {" "}
                <Star className="w-6 h-6 text-[#FFC107] fill-[#FFC107]" />
                <span className="text-sm bg-[#22C55E] px-2 py-1 rounded font-bold text-white">
                    Won
                </span>
            </>;


        case 'lost':
            return <>
                <span className="bg-[#FF1E00] px-2 py-1 rounded text-sm bg-grey  font-bold text-white">
                    Lost
                </span>
            </>;

        case 'early_won':
            return <>
                {" "}
                <Star className="w-6 h-6 text-[#FFC107] fill-[#FFC107]" />
                <span className="text-sm bg-[#22C55E] px-2 py-1 rounded font-bold text-white">
                    Early Won
                </span>
            </>;

        default:
            return null
    }
}