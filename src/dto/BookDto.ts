import type {ReviewDto} from "./ReviewDto.ts";

export interface BookDto {
    bookSeed: number;
    index: number;
    isbn: string;
    title: string;
    author: string;
    publisher: string;
    releaseYear: number;
    likes: number;
    reviews: ReviewDto[];
}