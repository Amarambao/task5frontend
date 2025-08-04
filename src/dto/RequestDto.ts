import Decimal from "decimal.js";

export interface RequestDto {
    seed: number,
    startIndex: number,
    returnCount: number,
    region: string | null,
    avgLikes: Decimal | null,
    avgReviewCount: Decimal | null,
}