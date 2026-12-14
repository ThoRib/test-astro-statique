import type { APIRoute } from "astro";
import { articles } from "../../data/articles";

export const GET: APIRoute = () => {
    return Response.json(articles)
}